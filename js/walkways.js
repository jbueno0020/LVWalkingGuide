// Use only connected OSM ways. Shared coordinates on different levels do
// not imply a crossing. Missing sections stay blank on the map.
class Walkways {
  static distance(a, b) {
    return Math.hypot((a.lat - b.lat) * 111200, (a.lng - b.lng) * 89900);
  }

  static async load(hotels, signal) {
    const lat = hotels.map(h => h.lat), lng = hotels.map(h => h.lng);
    const box = [Math.min(...lat) - .003, Math.min(...lng) - .004,
      Math.max(...lat) + .003, Math.max(...lng) + .004].map(v => v.toFixed(5)).join(",");
    const query = `[out:json][timeout:20];(
      way["highway"~"^(footway|pedestrian|steps|path|corridor)$"](${box});
      way["indoor"="corridor"](${box});
      way["building"]["name"](${box});
    );(._;>;);out body qt;`;
    const response = await fetch("https://overpass-api.de/api/interpreter?data=" +
      encodeURIComponent(query), {signal, referrerPolicy: "origin"});
    if (!response.ok) throw new Error("Pedestrian data unavailable");
    const data = await response.json();
    if (data.remark || !data.elements?.length) throw new Error("Incomplete walkway data");
    return new Walkways(data.elements);
  }

  constructor(elements) {
    this.nodes = new Map();
    for (const n of elements) {
      if (n.type === "node" && this.allowed(n.tags)) {
        this.nodes.set(n.id, {id:n.id, lat:n.lat, lng:n.lon, tags:n.tags || {}, edges:[], buildings:[]});
      }
    }
    for (const way of elements) {
      if (way.type !== "way" || !way.tags || !this.allowed(way.tags)) continue;
      const t = way.tags;
      if (t.building) {
        for (const id of way.nodes) this.nodes.get(id)?.buildings.push(t.name);
        continue;
      }
      if (t.area === "yes" || t.indoor === "room" || t.highway === "construction") continue;
      const indoor = t.highway === "corridor" || ["yes","corridor"].includes(t.indoor);
      const bridge = Boolean(t.bridge && t.bridge !== "no");
      const direction = t["oneway:foot"] || (t.conveying === "forward" ? "yes" :
        t.conveying === "backward" ? "-1" : "no");
      for (let i = 1; i < way.nodes.length; i++) {
        const a = this.nodes.get(way.nodes[i-1]), b = this.nodes.get(way.nodes[i]);
        if (!a || !b) continue;
        const edge = {indoor, bridge, meters:Walkways.distance(a,b)};
        if (direction !== "-1") a.edges.push({...edge, to:b});
        if (direction !== "yes") b.edges.push({...edge, to:a});
        a.connected = b.connected = true;
      }
    }
    this.points = [...this.nodes.values()].filter(n => n.connected);
    this.anchors = new Map();
  }

  allowed(tags = {}) {
    return !["no","private","delivery","emergency","employees"].includes(tags.foot || tags.access)
      && !["service","emergency","private"].includes(tags.entrance)
      && !["wall","fence","locked_gate"].includes(tags.barrier);
  }

  anchor(hotel, indoor, exit) {
    const key = [hotel.id,indoor,exit].join("/");
    if (this.anchors.has(key)) return this.anchors.get(key);
    const normalize = s => (s || "").toLowerCase().replace(/['’]/g,"")
      .replace(/[^a-z0-9]+/g," ").trim().replace(/^the /,"");
    const name = hotel.id === "delano" ? "w las vegas" : normalize(hotel.name.split(/\s+(?:at Wynn|Las Vegas|Hotel|Resort|\()/)[0]);
    let nearest, best = 180;
    const doors = [];
    for (const n of this.points) {
      const d = Walkways.distance(n, hotel);
      if (d > 420) continue;
      const entrance = ["yes","main"].includes(n.tags.entrance)
        || (exit && n.tags.entrance === "exit");
      if (entrance && n.buildings.some(b => {
        const building = normalize(b);
        return (building === name || building.startsWith(name + " ")) &&
          !/parking|garage|theater|arena|station|convention/.test(building);
      })) doors.push(n);
      if (d < best && !n.tags.entrance && n.edges.some(e => !e.indoor && !e.bridge)) {
        nearest = n;
        best = d;
      }
    }
    const result = {door: doors.length > 0, points: doors.length ? doors : indoor || !nearest ? [] : [nearest]};
    this.anchors.set(key, result);
    return result;
  }

  route(from, to, type) {
    const indoor = type === "indoor_walkway";
    const start = this.anchor(from, indoor, true), end = this.anchor(to, indoor, false);
    if (!start.points.length || !end.points.length) return null;
    const targets = new Set(end.points);
    const queue = [], costs = new Map();
    const visit = (node, cost, prev, bridge) => {
      if ((costs.get(node) ?? Infinity) <= cost) return;
      costs.set(node, cost);
      const priority = cost + Math.min(...end.points.map(n => Walkways.distance(n,node)));
      queue.push({node, cost, prev, priority, bridge});
    };
    for (const n of start.points) visit(n,0,null,false);
    const limit = Walkways.distance(from,to) * 2.5 + 200;
    while (queue.length) {
      queue.sort((a,b) => b.priority - a.priority);
      const current = queue.pop();
      if (current.cost > costs.get(current.node)) continue;
      if (current.priority > limit) return null;
      if (targets.has(current.node)) {
        if (type === "pedestrian_bridge" && !current.bridge) return null;
        const path = [];
        for (let p = current; p; p = p.prev) path.push(p.node);
        if (path.length < 2) return null;
        return {path:path.reverse(), meters:current.cost, exit:start.door, entry:end.door};
      }
      for (const edge of current.node.edges) {
        if (edge.indoor !== indoor) continue;
        visit(edge.to, current.cost + edge.meters, current, current.bridge || edge.bridge);
      }
    }
    return null;
  }
}
