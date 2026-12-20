/**
 * Las Vegas Strip Walking Guide - Interactive Map
 *
 * Leaflet map of properties and connected pedestrian paths.
 */

class StripMap {
  constructor(containerId, data, pathfinder) {
    this.data = data;
    this.pathfinder = pathfinder;
    this.markers = {};
    this.summary = document.getElementById("walk-summary");
    this.selector = document.getElementById("walk-step");
    this.selector.addEventListener("change", () => this.drawSteps());
    this.steps = [];

    // Center of the Strip (approx Flamingo Rd & LV Blvd)
    this.map = L.map(containerId, {
      center: [36.1155, -115.1725],
      zoom: 15,
      minZoom: 13,
      maxZoom: 19,
      zoomControl: true,
    });

    // Dark-themed tile layer
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 19,
    }).addTo(this.map);

    this._addHotelMarkers();
    this.layer = L.layerGroup().addTo(this.map);
  }

  _getMarkerColor(hotel) {
    if (!hotel.gaming) return "#7f8c8d";
    switch (hotel.zone) {
      case "north": return "#3498db";
      case "mid": return "#c8a84e";
      case "south": return "#e94560";
      default: return "#c8a84e";
    }
  }

  _createHotelIcon(hotel, isRouteStop) {
    const color = isRouteStop ? "#27ae60" : this._getMarkerColor(hotel);
    const size = isRouteStop ? 12 : 8;
    const borderColor = isRouteStop ? "#fff" : "rgba(255,255,255,0.6)";
    const borderWidth = isRouteStop ? 3 : 2;

    return L.divIcon({
      className: "hotel-map-marker",
      html: `<div style="
        width: ${size * 2}px;
        height: ${size * 2}px;
        background: ${color};
        border: ${borderWidth}px solid ${borderColor};
        border-radius: 50%;
        box-shadow: 0 0 ${isRouteStop ? 12 : 6}px ${color}80;
      "></div>`,
      iconSize: [size * 2, size * 2],
      iconAnchor: [size, size],
    });
  }

  _addHotelMarkers() {
    for (const hotel of this.data.hotels) {
      if (!hotel.lat || !hotel.lng || hotel.closed) continue;

      const icon = this._createHotelIcon(hotel, false);
      const marker = L.marker([hotel.lat, hotel.lng], { icon })
        .addTo(this.map);

      // Build popup content
      const connections = this.pathfinder.getConnections(hotel.id);
      const transit = this.pathfinder.getTransitOptions(hotel.id);
      const indoorConns = connections.filter((c) => c.type === "indoor_walkway");

      let popupHtml = `
        <div class="map-popup">
          <h4>${hotel.name}</h4>
          <p class="popup-desc">${hotel.description}</p>
          <p class="popup-meta">
            ${hotel.side.toUpperCase()} side | ${hotel.zone.toUpperCase()} Strip
            ${hotel.gaming ? " | Casino" : ""}
          </p>
      `;

      if (indoorConns.length > 0) {
        popupHtml += `<div class="popup-section"><strong>Indoor walkways:</strong><ul>`;
        for (const c of indoorConns) {
          popupHtml += `<li>${c.toName} (${c.minutes} min)</li>`;
        }
        popupHtml += `</ul></div>`;
      }

      if (transit.length > 0) {
        popupHtml += `<div class="popup-section"><strong>Transit:</strong><ul>`;
        for (const t of transit) {
          popupHtml += `<li>${t.name} ${t.type === "monorail" ? "($)" : "(free)"}</li>`;
        }
        popupHtml += `</ul></div>`;
      }

      popupHtml += `
        <div class="popup-actions">
          <button onclick="stripMapInstance.setAsStart('${hotel.id}')">Set as Start</button>
          <button onclick="stripMapInstance.setAsDestination('${hotel.id}')">Set as Destination</button>
        </div>
      </div>`;

      marker.bindPopup(popupHtml, { maxWidth: 280, className: "dark-popup" });

      // Add permanent label
      marker.bindTooltip(hotel.name, {
        permanent: false,
        direction: hotel.side === "west" ? "left" : "right",
        className: "hotel-tooltip",
        offset: hotel.side === "west" ? [-12, 0] : [12, 0],
      });

      this.markers[hotel.id] = marker;
    }
  }

  showRoute(route) {
    this.showSteps(route.steps);
  }

  showMultiStopRoute(route) {
    this.showSteps(route.segments.flatMap(s => s.steps));
  }

  async showSteps(steps) {
    this.clearRoute();
    const hotels = new Map(this.data.hotels.map(h => [h.id, h]));
    this.steps = steps.map(step => ({
      from: hotels.get(step.from), to: hotels.get(step.to), type: step.connection.type,
      walking: ["pedestrian_bridge","sidewalk","indoor_walkway"].includes(step.connection.type),
    }));
    if (!this.steps.length) return;
    this.selector.replaceChildren(new Option("Entire route", "-1"));
    this.steps.forEach((s,i) => this.selector.add(new Option(
      `${i+1}. ${s.from.name} → ${s.to.name}`, i)));
    this.selector.parentElement.hidden = false;
    const walk = this.steps.filter(s => s.walking);
    this.state = walk.length ? "loading" : "done";
    this.drawSteps();
    if (!walk.length) return;

    const request = this.request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 25000);
    try {
      const network = await Walkways.load(walk.flatMap(s => [s.from, s.to]), request.signal);
      if (this.request !== request) return;
      const cards = document.querySelectorAll("#route-results .route-step");
      this.steps.forEach((step,i) => {
        if (!step.walking) return;
        const g = step.geometry = network.route(step.from,step.to,step.type);
        const link = cards[i]?.querySelector("a.maps-link");
        if (!g || !link) return;
        const url = new URL(link.href);
        const coords = n => [n.lat,n.lng].join(",");
        if (g.exit) url.searchParams.set("origin", coords(g.path[0]));
        if (g.entry) url.searchParams.set("destination", coords(g.path.at(-1)));
        link.href = url.href;
      });
      this.state = "done";
    } catch {
      if (this.request !== request) return;
      this.state = "error";
    } finally {
      clearTimeout(timeout);
    }
    this.drawSteps();
  }

  drawSteps() {
    this.layer.clearLayers();
    const selected = Number(this.selector.value);
    const visible = selected < 0 ? this.steps : [this.steps[selected]];
    const bounds = [];
    let mapped = 0, meters = 0, approximate = false;
    for (const step of visible) {
      const g = step.geometry;
      if (!g) {
        bounds.push(step.from, step.to);
        if (visible.length === 1) {
          for (const [hotel, direction] of [[step.from,"top"], [step.to,"bottom"]]) {
            L.tooltip({permanent:true, direction, className:"walk-label", offset:[0,direction === "top" ? -10 : 10]})
              .setLatLng(hotel).setContent(hotel.name).addTo(this.layer);
          }
        }
        continue;
      }
      mapped++;
      meters += g.meters;
      approximate ||= !g.exit || !g.entry;
      const coords = g.path.map(n => [n.lat,n.lng]);
      bounds.push(...coords);
      const color = step.type === "indoor_walkway" ? "#5ee6a5" :
        step.type === "pedestrian_bridge" ? "#ffae53" : "#66d7ff";
      L.polyline(coords, {color:"#101522", weight:9}).addTo(this.layer);
      L.polyline(coords, {color, weight:5}).addTo(this.layer)
        .bindTooltip(`${step.from.name} → ${step.to.name} · ${Math.round(g.meters)} m`)
        .on("click", () => this.focusStep(this.steps.indexOf(step)));
      const label = (point, hotel, door, action, direction) => {
        const level = door && point.tags.level != null ? " · Level " + point.tags.level : "";
        const text = document.createElement("span");
        text.textContent = door ? action + " · " + hotel.name + level : "Near " + hotel.name;
        const marker = L.circleMarker(point, {
          color, radius:7, weight:3, fillColor:door ? color : "#101522", fillOpacity:1,
        }).addTo(this.layer);
        marker.bindTooltip(text, {permanent:visible.length === 1, direction, className:"walk-label"});
      };
      label(g.path[0], step.from, g.exit, "Exit", "top");
      label(g.path.at(-1), step.to, g.entry, "Enter", "bottom");
    }
    const walking = visible.filter(s => s.walking).length;
    let note = "";
    if (!walking) note = "Transit segment. Follow station signs and the written instructions.";
    else if (this.state === "loading") note = "Finding connected pedestrian paths…";
    else if (this.state === "error") note = "Walking data unavailable. Pins show properties only. Use the directions above.";
    else if (!mapped) note = "No connected path found for this section. Pins show properties only. Follow the written directions and posted signs.";
    else {
      note = `${mapped} of ${walking} walking sections mapped · ${Math.round(meters)} m shown. `;
      if (approximate) note += "Hollow dots are nearby paths, not confirmed doors. ";
      if (mapped < walking || visible.length > 1) note += "Gaps are unmapped or transit. ";
      note += "OpenStreetMap data may differ from signs or current access.";
    }
    this.summary.textContent = note;
    if (bounds.length) this.map.fitBounds(bounds, {padding:[42,65], maxZoom:19});
  }

  focusStep(index) {
    if (!this.steps[index]) return;
    if (this.selector.value === String(index)) return;
    this.selector.value = String(index);
    this.drawSteps();
  }

  clearRoute() {
    this.request?.abort();
    this.request = null;
    this.layer.clearLayers();
    this.steps = [];
    this.selector.parentElement.hidden = true;
    this.summary.textContent = "Select two resorts to see mapped walking paths.";
  }

  setAsStart(hotelId) {
    const select = document.getElementById("from-select");
    if (select) {
      select.value = hotelId;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      this.map.closePopup();
    }
  }

  setAsDestination(hotelId) {
    const select = document.getElementById("to-select");
    if (select) {
      select.value = hotelId;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      this.map.closePopup();
    }
  }

  /**
   * Pan and zoom to a specific hotel.
   */
  focusHotel(hotelId) {
    const marker = this.markers[hotelId];
    if (marker) {
      this.map.setView(marker.getLatLng(), 17, { animate: true });
      marker.openPopup();
    }
  }

  /**
   * Resize map when container becomes visible (needed for tabs).
   */
  invalidateSize() {
    this.map.invalidateSize();
  }
}

// Global reference for popup button callbacks
let stripMapInstance = null;
