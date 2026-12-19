/**
 * Las Vegas Strip Walking Guide - Pathfinder
 *
 * Uses Dijkstra's algorithm to find the best walking route between
 * any two locations on the Strip. Supports filtering by connection
 * type (e.g., avoid paid monorail, prefer indoor routes).
 */

class StripPathfinder {
  constructor(data) {
    this.data = data;
    this.graph = this._buildGraph();
  }

  _buildGraph() {
    const graph = {};

    for (const hotel of this.data.hotels) {
      graph[hotel.id] = [];
    }

    for (const conn of this.data.connections) {
      const add = (from, to) => {
        graph[from].push({
          to,
          weight: conn.walkMinutes,
          connection: this._orient(conn, from, to),
        });
      };
      add(conn.from, conn.to);
      if (!conn.oneWay) add(conn.to, conn.from);
    }

    return graph;
  }

  // Instructions belong to a direction of travel, even on a two-way path.
  _orient(conn, from, to) {
    const leg = { ...conn, from, to };
    const start = this.data.hotels.find(h => h.id === from);
    const end = this.data.hotels.find(h => h.id === to);
    const heading = end.lat > start.lat ? "north" : "south";
    if (conn.type === "pedestrian_bridge") {
      const across = start.side === end.side ? heading : end.side;
      leg.directions = [
        `At ${start.name}, follow signs to the pedestrian bridge. Use the escalator or elevator to reach bridge level.`,
        `Cross ${across} toward ${end.name} and follow the entrance signs at the landing.`,
      ];
    } else if (conn.type === "monorail") {
      const station = id => this.data.monorail.stations.find(s => s.id === id);
      leg.description = `${station(from).name} → ${station(to).name}`;
      leg.directions = [
        station(from).boarding,
        `Use a valid ticket and board the ${heading}bound train toward ${heading === "north" ? "SAHARA" : "MGM Grand"}.`,
        `Get off at ${station(to).name} and follow signs for ${end.name}.`,
      ];
    } else if (from !== conn.from && conn.directions) {
      if (conn.type === "sidewalk") {
        leg.description = `Walk ${heading} on the ${start.side} side of Las Vegas Boulevard.`;
        leg.directions = [
          `From ${start.name}, follow signs to the Strip sidewalk.`,
          `Continue toward ${end.name}. Use signed pedestrian crossings at intersections.`,
        ];
      } else if (conn.type === "free_tram") {
        const aria = conn.rideName === "Aria Express";
        leg.description = aria ? "Ride the ARIA Express toward Bellagio." : "Take the express tram to Mandalay Bay.";
        leg.directions = aria
          ? ["Follow tram signs to the shared ARIA / Park MGM platform.", "Ride past Crystals to Bellagio / Vdara and follow signs to Bellagio."]
          : ["Follow free tram signs at Excalibur.", "Board for Mandalay Bay. The express skips Luxor."];
      } else {
        leg.description = `Follow indoor signs for ${end.name}.`;
        leg.directions = [conn.reverseHint, `Continue through the connecting corridor into ${end.name}.`].filter(Boolean);
      }
    }
    return leg;
  }

  /**
   * Find the preferred path between two locations.
   *
   * @param {string} fromId - Starting hotel ID
   * @param {string} toId - Destination hotel ID
   * @param {object} options - Route preferences
   * @param {boolean} options.useMonorail - Include monorail connections (default: true)
   * @param {boolean} options.useTrams - Include free tram connections (default: true)
   * @param {boolean} options.preferIndoor - Weight outdoor routes higher (default: false)
   * @returns {object} Route with steps, total time, and connection details
   */
  findRoute(fromId, toId, options = {}) {
    const {
      useMonorail = true,
      useTrams = true,
      preferIndoor = false,
      easiest = true,
    } = options;

    if (!Object.hasOwn(this.graph, fromId) || !Object.hasOwn(this.graph, toId)) return null;
    if (fromId === toId) {
      return { steps: [], totalMinutes: 0, from: fromId, to: toId };
    }

    // Dijkstra's algorithm
    const distances = {};
    const previous = {};
    const previousEdge = {};
    const visited = new Set();
    const queue = [];

    for (const id of Object.keys(this.graph)) {
      distances[id] = Infinity;
    }
    distances[fromId] = 0;
    queue.push({ id: fromId, distance: 0 });

    while (queue.length > 0) {
      // Get node with smallest distance
      queue.sort((a, b) => a.distance - b.distance);
      const current = queue.shift();

      if (visited.has(current.id)) continue;
      visited.add(current.id);

      if (current.id === toId) break;

      const neighbors = this.graph[current.id] || [];
      for (const edge of neighbors) {
        if (visited.has(edge.to)) continue;

        // Filter by transport preferences
        if (!useMonorail && edge.connection.type === "monorail") continue;
        if (!useTrams && edge.connection.type === "free_tram") continue;

        let weight = edge.weight;

        // These are ranking preferences only. Keep the ETA in real minutes.
        const type = edge.connection.type;
        if (easiest) {
          weight += 1; // Another set of signs to navigate
          if (type === "sidewalk") weight += 3;
          if (type === "pedestrian_bridge") weight += 4;
          if (type === "free_tram") weight += 5;
          if (type === "monorail") weight += 10;
        }
        if (preferIndoor && (type === "sidewalk" || type === "pedestrian_bridge")) {
          weight += edge.weight + 4;
        }

        const newDist = distances[current.id] + weight;
        if (newDist < distances[edge.to]) {
          distances[edge.to] = newDist;
          previous[edge.to] = current.id;
          previousEdge[edge.to] = edge.connection;
          queue.push({ id: edge.to, distance: newDist });
        }
      }
    }

    // Reconstruct path
    if (distances[toId] === Infinity) {
      return null; // No route found
    }

    const steps = [];
    let currentId = toId;
    while (currentId !== fromId) {
      steps.unshift({
        from: previous[currentId],
        to: currentId,
        connection: previousEdge[currentId],
      });
      currentId = previous[currentId];
    }

    return {
      steps,
      totalMinutes: steps.reduce((sum, step) => sum + step.connection.walkMinutes, 0),
      from: fromId,
      to: toId,
    };
  }

  /**
   * Get all direct connections from a hotel.
   */
  getConnections(hotelId) {
    return (this.graph[hotelId] || []).map((edge) => ({
      to: edge.to,
      toName: this._hotelName(edge.to),
      type: edge.connection.type,
      minutes: edge.weight,
      description: edge.connection.description,
    }));
  }

  /**
   * Find which tram/monorail routes serve a hotel.
   */
  getTransitOptions(hotelId) {
    const options = [];

    // Check monorail stations
    for (const station of this.data.monorail.stations) {
      if (
        station.id === hotelId ||
        station.nearbyHotels.includes(hotelId)
      ) {
        options.push({
          type: "monorail",
          name: "Las Vegas Monorail",
          station: station.name,
          cost: this.data.monorail.cost,
          hours: this.data.monorail.hours,
        });
        break;
      }
    }

    // Check free trams
    for (const tram of this.data.freeTrams) {
      if (tram.stops.includes(hotelId)) {
        options.push({
          type: "free_tram",
          name: tram.name,
          stops: tram.stops.map((s) => this._hotelName(s)),
          hours: tram.hours,
          note: tram.note,
        });
      }
    }

    return options;
  }

  _hotelName(id) {
    const hotel = this.data.hotels.find((h) => h.id === id);
    return hotel ? hotel.name : id;
  }

  /**
   * Find a multi-stop route through a list of waypoints.
   * Returns an array of route segments and aggregate stats.
   */
  findMultiStopRoute(stops, options = {}) {
    if (stops.length < 2) return null;

    const segments = [];
    let totalMinutes = 0;
    let totalDistance = 0;

    for (let i = 0; i < stops.length - 1; i++) {
      const route = this.findRoute(stops[i], stops[i + 1], options);
      if (!route) return null;
      route.distance = this._estimateDistance(route);
      segments.push(route);
      totalMinutes += route.totalMinutes;
      totalDistance += route.distance;
    }

    return {
      stops,
      segments,
      totalMinutes,
      totalDistance,
      totalSteps: segments.reduce((sum, s) => sum + s.steps.length, 0),
    };
  }

  /**
   * Estimate walking distance in miles for a route.
   * Uses GPS coordinates when available, otherwise estimates from walk time.
   * Average walking speed: ~3 mph (~0.05 miles per minute).
   */
  _estimateDistance(route) {
    let totalMiles = 0;
    for (const step of route.steps) {
      const fromHotel = this.data.hotels.find((h) => h.id === step.from);
      const toHotel = this.data.hotels.find((h) => h.id === step.to);

      if (fromHotel?.lat && toHotel?.lat) {
        totalMiles += StripPathfinder._haversine(
          fromHotel.lat, fromHotel.lng, toHotel.lat, toHotel.lng
        );
      } else {
        totalMiles += step.connection.walkMinutes * 0.05;
      }
    }
    return totalMiles;
  }

  /**
   * Haversine formula to calculate distance between two GPS points in miles.
   */
  static _haversine(lat1, lon1, lat2, lon2) {
    const R = 3958.8; // Earth radius in miles
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * Find the nearest hotel to a given GPS coordinate.
   */
  findNearestHotel(lat, lng) {
    let closest = null;
    let minDist = Infinity;

    for (const hotel of this.data.hotels) {
      if (!hotel.lat || !hotel.lng || hotel.closed) continue;
      const dist = StripPathfinder._haversine(lat, lng, hotel.lat, hotel.lng);
      if (dist < minDist) {
        minDist = dist;
        closest = hotel;
      }
    }

    return closest ? { hotel: closest, distanceMiles: minDist } : null;
  }

  /**
   * Get a human-readable label for a connection type.
   */
  static connectionLabel(type) {
    const labels = {
      indoor_walkway: "Indoor Walkway",
      pedestrian_bridge: "Pedestrian Bridge",
      free_tram: "Free Tram",
      monorail: "Monorail",
      sidewalk: "Sidewalk",
    };
    return labels[type] || type;
  }

  /**
   * Get an icon/emoji for a connection type.
   */
  static connectionIcon(type) {
    const icons = {
      indoor_walkway: "\u{1F3E2}",
      pedestrian_bridge: "\u{1F309}",
      free_tram: "\u{1F68B}",
      monorail: "\u{1F69D}",
      sidewalk: "\u{1F6B6}",
    };
    return icons[type] || "";
  }
}
