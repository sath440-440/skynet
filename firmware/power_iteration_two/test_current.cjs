const assert = require("node:assert/strict");
const fs = require("node:fs");
(async () => {
  const { instance } = await WebAssembly.instantiate(fs.readFileSync(process.argv[2]));
  const { memory, skynet_power_current_a: convert } = instance.exports;
  const view = new DataView(memory.buffer);
  for (const [zero, ref] of [[2048,3.3], [2040.25,3.27]]) {
    for (let code = 0; code < 4096; code++) {
      assert.equal(convert(code, zero, ref, 64), 1);
      assert.ok(Math.abs(view.getFloat32(64,true) - (code-zero)*ref/(4096*0.060)) < 1e-5);
    }
  }
  for (const args of [[4096,2048,3.3],[0,-1,3.3],[0,4096,3.3],[0,NaN,3.3],[0,0,0],[0,0,Infinity]]) {
    view.setFloat32(64,123,true);
    assert.equal(convert(...args,64),0);
    assert.equal(view.getFloat32(64,true),123);
  }
  assert.equal(convert(2048,2048,3.3,0),0);
  console.log("8192 valid conversions and 7 invalid arguments passed.");
})().catch(error => { console.error(error); process.exit(1); });
