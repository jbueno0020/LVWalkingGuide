const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = ["data", "pathfinder"].map(name =>
  fs.readFileSync(require.resolve("../js/" + name + ".js"), "utf8")
).join("\n");
const guide = vm.runInNewContext(source + "\nnew StripPathfinder(STRIP_DATA)");
const stops = guide.data.hotels.filter(h => !h.closed);

test("every selectable pair has coherent directions and unweighted times", () => {
  for (const a of stops) for (const b of stops) {
    for (const options of [
      { useTrams: false, useMonorail: false, preferIndoor: true },
      { easiest: false },
      { useMonorail: false },
    ]) {
      const route = guide.findRoute(a.id, b.id, options);
      assert.ok(route, a.id + " to " + b.id);
      let at = a.id;
      let minutes = 0;
      for (const { from, to, connection } of route.steps) {
        assert.equal(from, at);
        assert.equal(connection.from, from);
        assert.equal(connection.to, to);
        assert.ok(connection.description);
        if (options.useMonorail === false) assert.notEqual(connection.type, "monorail");
        if (options.useTrams === false) assert.notEqual(connection.type, "free_tram");
        at = to;
        minutes += connection.walkMinutes;
      }
      assert.equal(at, b.id);
      assert.equal(minutes, route.totalMinutes);
    }
  }
});

test("easy favors the indoor link, fastest can take the sidewalk", () => {
  assert.equal(guide.findRoute("encore", "wynn").steps[0].connection.type, "indoor_walkway");
  assert.equal(guide.findRoute("encore", "wynn", { easiest: false }).totalMinutes, 2);
});

test("Tropicana crossing uses two bridges and respects direction", () => {
  const route = guide.findRoute("excalibur", "mgm-grand");
  assert.equal(route.steps.length, 2);
  assert.equal(route.steps[0].to, "ny-ny");
  assert.match(route.steps[1].connection.directions.join(" "), /Cross east/);
});

test("express tram skips Luxor in reverse and the monorail heads south", () => {
  assert.ok(!guide.graph.luxor.some(e => e.to === "mandalay-bay" && e.connection.type === "free_tram"));
  const south = guide.findRoute("sahara", "mgm-grand", {useMonorail:true});
  assert.match(south.steps[0].connection.directions.join(" "), /southbound/);
});
