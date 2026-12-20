const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const Walkways = vm.runInNewContext(fs.readFileSync(require.resolve("../js/walkways.js"), "utf8") + "\nWalkways");
const a = {name:"Resort A", id:"a", lat:36.1, lng:-115.17};
const b = {name:"Resort B", id:"b", lat:36.101, lng:-115.172};

function sample(tags, doors = true) {
  const nodes = [a, {lat:36.101,lng:-115.17}, b].map((p,i) =>
    ({type:"node", id:i, lat:p.lat, lon:p.lng, tags: i !== 1 && doors ? {entrance:"main"} : {}}));
  return new Walkways([...nodes,
    {type:"way", nodes:[0], tags:{building:"yes", name:a.name}},
    {type:"way", nodes:[2], tags:{building:"yes", name:b.name}},
    {type:"way", nodes:[0,1,2], tags:{highway:"footway", ...tags}},
  ]);
}

test("keeps corners and reverses mapped doors", () => {
  const map = sample({bridge:"yes"});
  const route = map.route(b,a,"pedestrian_bridge");
  assert.equal(route.exit && route.entry,true);
  assert.equal(route.path.map(n => n.id).join(","),"2,1,0");
  assert.ok(route.meters > Walkways.distance(a,b));
});

test("rejects missing bridges, restricted access and backward travel", () => {
  assert.equal(sample({}).route(a,b,"pedestrian_bridge"),null);
  assert.equal(sample({access:"private"}).route(a,b,"sidewalk"),null);
  assert.equal(sample({"oneway:foot":"yes"}).route(b,a,"sidewalk"),null);
});

test("indoor routes require a mapped corridor and both doors", () => {
  assert.ok(sample({indoor:"yes"}).route(a,b,"indoor_walkway"));
  assert.equal(sample({}).route(a,b,"indoor_walkway"),null);
  assert.equal(sample({indoor:"yes"},false).route(a,b,"indoor_walkway"),null);
  assert.equal(sample({},false).route(a,b,"sidewalk").entry,false);
});
