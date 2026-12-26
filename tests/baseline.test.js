const { app, request, getAdminToken, registerUser } = require('./setup');
const db = require('../src/database');
const { ECPAY_CONFIG, generateCheckMacValue, verifyCheckMacValue, buildAioFormHtml } = require('../src/utils/ecpay');
const { calculatePricing } = require('../src/utils/pricing');
const vectors = require('./fixtures/ecpay-aio-vectors.json');

let token, productId;
const recipient = { recipientName: '隔離驗收', recipientEmail: 'acceptance@example.com', recipientAddress: '測試地址，請勿出貨' };
const bearer = () => ({ Authorization: 'Bearer ' + token });
async function add(quantity = 1) {
  return request(app).post('/api/cart').set(bearer()).send({ productId, quantity });
}
async function place() {
  await add();
  const res = await request(app).post('/api/orders').set(bearer()).send(recipient);
  expect(res.status).toBe(201);
  return res.body.data;
}
function queryResult(order, overrides = {}, valid = true) {
  const result = { MerchantID: ECPAY_CONFIG.merchantId, MerchantTradeNo: order.merchant_trade_no,
    TradeAmt: String(order.total_amount), TradeStatus: '1', PaymentType: 'Credit_CreditCard', ...overrides };
  result.CheckMacValue = generateCheckMacValue(result, ECPAY_CONFIG.hashKey, ECPAY_CONFIG.hashIV);
  if (!valid) result.CheckMacValue = 'invalid';
  return { ok: true, text: async () => new URLSearchParams(result).toString() };
}
function check(order) { return request(app).post('/api/orders/' + order.id + '/check-payment').set(bearer()); }

beforeEach(async () => {
  ({token} = await registerUser());
  const adminToken = await getAdminToken();
  const p = await request(app).post('/api/admin/products').set('Authorization', 'Bearer ' + adminToken)
    .send({ name: '隔離驗收花束', price: 400, stock: 20 });
  expect(p.status).toBe(201);
  productId = p.body.data.id;
});
afterEach(() => { vi.unstubAllGlobals(); delete process.env.ALLOW_SIMULATED_PAYMENTS; });

it('forces the test database into memory', () => {
  expect(db.pragma('database_list')[0].file).toBe('');
});
it.each([[0,0],[400,150],[499,150],[500,0],[501,0]])('prices subtotal %i with shipping %i', (subtotal, shipping) => {
  expect(calculatePricing(subtotal)).toEqual({ subtotal_amount: subtotal, shipping_fee: shipping, total_amount: subtotal + shipping });
});
it('keeps cart preview, order snapshot and ECPay amount equal', async () => {
  await add();
  const preview = await request(app).get('/api/cart').set(bearer());
  expect(preview.body.data).toMatchObject({ total: 400, shipping_fee: 150, total_amount: 550 });
  const response = await request(app).post('/api/orders').set(bearer()).send({ ...recipient, totalAmount: 1, shippingFee: 0 });
  const order = response.body.data;
  expect(order).toMatchObject({ total_amount: 550, shipping_fee: 150 });
  expect(order.merchant_trade_no).toMatch(/^[a-zA-Z0-9]{20}$/);
  const page = await request(app).get('/ecpay/payment/' + order.id);
  expect(page.text).toContain('name="TotalAmount" value="550"');
  expect(page.text).toContain('name="ChoosePayment" value="Credit"');
  expect(page.text).toContain('https://payment-stage.ecpay.com.tw/Cashier/AioCheckOut/V5');
  const cleared = await request(app).get('/api/cart').set(bearer());
  expect(cleared.body.data.items).toHaveLength(0);
  expect(db.prepare('SELECT stock FROM products WHERE id = ?').get(productId).stock).toBe(19);
});
it.each([1.5, '2abc', '2', 0, -1])('rejects non-positive or non-integer quantity %s', async quantity => {
  expect((await add(quantity)).status).toBe(400);
});
it('rechecks stock before ordering and leaves cart and stock unchanged on failure', async () => {
  await add(2);
  db.prepare('UPDATE products SET stock = 1 WHERE id = ?').run(productId);
  const res = await request(app).post('/api/orders').set(bearer()).send(recipient);
  expect(res.status).toBe(400);
  expect(res.body.error).toBe('STOCK_INSUFFICIENT');
  expect(db.prepare('SELECT COUNT(*) AS n FROM orders WHERE user_id = ?').get(require('jsonwebtoken').decode(token).userId).n).toBe(0);
  expect((await request(app).get('/api/cart').set(bearer())).body.data.items).toHaveLength(1);
});
it('merges guest and member carts once after successful login', async () => {
  const member = await registerUser({password:'cart-password'});
  await request(app).post('/api/cart').set('Authorization','Bearer '+member.token).send({ productId, quantity: 1 });
  const sid = 'isolated-guest-' + productId;
  await request(app).post('/api/cart').set('X-Session-Id',sid).send({productId,quantity:2});
  const credentials = {email:member.user.email,password:'cart-password'};
  const wrong = await request(app).post('/api/auth/login').set('X-Session-Id',sid).send({...credentials,password:'wrong'});
  expect(wrong.status).toBe(401);
  expect((await request(app).get('/api/cart').set('X-Session-Id',sid)).body.data.items).toHaveLength(1);
  for (let i=0;i<2;i++) expect((await request(app).post('/api/auth/login').set('X-Session-Id',sid).send(credentials)).status).toBe(200);
  const memberCart = await request(app).get('/api/cart').set('Authorization','Bearer '+member.token);
  expect(memberCart.body.data.items).toHaveLength(1);
  expect(memberCart.body.data.items[0].quantity).toBe(3);
  expect((await request(app).get('/api/cart').set('X-Session-Id',sid)).body.data.items).toHaveLength(0);
});
it('claims a guest cart when registering and isolates unrelated sessions', async () => {
  const sid='register-'+productId;
  await request(app).post('/api/cart').set('X-Session-Id',sid).send({productId,quantity:1});
  const res=await request(app).post('/api/auth/register').set('X-Session-Id',sid)
    .send({email:sid+'@example.com',password:'password123',name:'訪客轉會員'});
  expect(res.status).toBe(201);
  expect((await request(app).get('/api/cart').set('Authorization','Bearer '+res.body.data.token)).body.data.items).toHaveLength(1);
  expect((await request(app).get('/api/cart').set(bearer())).body.data.items).toHaveLength(0);
});
it.each(vectors)('matches official AIO vector: $name', v => {
  expect(generateCheckMacValue(v.params,v.hashKey,v.hashIV)).toBe(v.expected);
  expect(verifyCheckMacValue({...v.params,CheckMacValue:v.expected},v.hashKey,v.hashIV)).toBe(true);
});
it('marks paid once after a verified matching credit payment without deducting stock again', async () => {
  const order=await place();
  const fetchMock=vi.fn().mockResolvedValue(queryResult(order));
  vi.stubGlobal('fetch',fetchMock);
  for(let i=0;i<2;i++) expect((await check(order)).body.data.status).toBe('paid');
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(db.prepare('SELECT stock FROM products WHERE id = ?').get(productId).stock).toBe(19);
  expect((await request(app).get('/ecpay/payment/'+order.id)).status).toBe(302);
});
it.each([
  ['invalid MAC',{},false], ['wrong merchant',{MerchantID:'wrong'},true],
  ['wrong trade',{MerchantTradeNo:'wrong'},true], ['wrong amount',{TradeAmt:'1'},true],
  ['BNPL application approval',{PaymentType:'BNPL'},true]
])('does not mark paid for %s',async (_label,overrides,valid) => {
  const order=await place();
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue(queryResult(order,overrides,valid)));
  expect((await check(order)).status).toBe(500);
  expect(db.prepare('SELECT status FROM orders WHERE id = ?').get(order.id).status).toBe('pending');
});
it('keeps pending when payment is not complete',async () => {
  const order=await place();
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue(queryResult(order,{TradeStatus:'0'})));
  expect((await check(order)).body.data.status).toBe('pending');
});
it('returns a controlled error on network failure and keeps the order pending',async () => {
  const order=await place();
  vi.stubGlobal('fetch',vi.fn().mockRejectedValue(new Error('network timeout')));
  const res=await check(order);
  expect(res.status).toBe(500);
  expect(res.body.message).not.toContain('network timeout');
  expect(db.prepare('SELECT status FROM orders WHERE id = ?').get(order.id).status).toBe('pending');
});
it('rejects another member payment query before contacting ECPay',async () => {
  const order=await place();
  const other=await registerUser();
  const fetchMock=vi.fn();vi.stubGlobal('fetch',fetchMock);
  expect((await request(app).post('/api/orders/'+order.id+'/check-payment').set('Authorization','Bearer '+other.token)).status).toBe(404);
  expect(fetchMock).not.toHaveBeenCalled();
});
it('handles an old order without a trade number and disables simulated payment by default',async () => {
  const order=await place();
  db.prepare('UPDATE orders SET merchant_trade_no = NULL WHERE id = ?').run(order.id);
  expect((await request(app).get('/ecpay/payment/'+order.id)).status).toBe(400);
  expect((await check(order)).body.error).toBe('NO_TRADE_NO');
  expect((await request(app).patch('/api/orders/'+order.id+'/pay').set(bearer()).send({action:'success'})).status).toBe(404);
});
it('keeps long Chinese item names meaningful and within the payment form byte budget', () => {
  const html=buildAioFormHtml({id:'test',merchant_trade_no:'Test123',total_amount:550},[{product_name:'花'.repeat(200),quantity:1}]);
  const name=html.match(/name="ItemName" value="([^"]*)"/)[1];
  expect(name).toContain('花');
  expect(Buffer.byteLength(name,'utf8')).toBeLessThanOrEqual(400);
});
