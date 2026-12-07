const assert = require('node:assert/strict');
const test = require('node:test');

test('HTTP server starts, parses JSON and stops', async t => {
  const service = new (require('..'))({config: {get: () => ({keys: ['fixture'], session: {enable: true}})}, logger: console});
  service.port = 0;
  service.useRouter(service.router.post('/echo', ctx => {ctx.body = ctx.request.body;}));
  const server = await service.run();
  t.after(() => service.stop());
  const result = await fetch('http://127.0.0.1:' + server.address().port + '/echo', {
    method: 'POST', headers: {'content-type': 'application/json'}, body: '{"value":42}'
  });
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), {value: 42});
});
