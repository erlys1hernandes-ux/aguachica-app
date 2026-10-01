/* ===========================================================
   Aguachica Tourism App — Map builders (Leaflet.js)
   =========================================================== */

/* ---------- Home page: vector map of Cesar with Aguachica highlighted ---------- */

function buildContextMap(elementId, geoJsonPath) {
  const map = L.map(elementId, {
    zoomControl: true,
    scrollWheelZoom: false,
    attributionControl: false
  });

  fetch(geoJsonPath)
    .then(res => res.json())
    .then(geo => {
      const layer = L.geoJSON(geo, {
        style: feature => {
          const isAguachica = feature.properties.MPIOS === "20011";
          return {
            color: isAguachica ? "#8f1418" : "#1B7A3D",
            weight: isAguachica ? 2.5 : 1,
            fillColor: isAguachica ? "#C8262A" : "#EFF7F1",
            fillOpacity: isAguachica ? 0.9 : 0.5
          };
        },
        onEachFeature: (feature, lyr) => {
          const name = feature.properties.NOMBRE_MPI;
          const isAguachica = feature.properties.MPIOS === "20011";
          lyr.bindTooltip(name.charAt(0) + name.slice(1).toLowerCase(), {
            sticky: true,
            className: "map-tooltip"
          });
          lyr.on("mouseover", () => lyr.setStyle({ fillOpacity: isAguachica ? 1 : 0.85 }));
          lyr.on("mouseout", () => lyr.setStyle({ fillOpacity: isAguachica ? 0.85 : 0.6 }));
        }
      }).addTo(map);

      map.fitBounds(layer.getBounds(), { padding: [16, 16] });
    })
    .catch(() => {
      // Fallback if the geojson can't load (e.g. opened via file:// without a server)
      map.setView([AGUACHICA_CENTER.lat, AGUACHICA_CENTER.lng], 8);
      L.marker([AGUACHICA_CENTER.lat, AGUACHICA_CENTER.lng]).addTo(map);
    });

  return map;
}

/* Small locator inset: where Cesar sits within Colombia. Uses real
   tiles zoomed far out (kept tiny and non-interactive) rather than a
   hand-drawn country shape, so it stays accurate without bundling a
   second heavy boundary file. */
function buildLocatorInset(elementId) {
  const map = L.map(elementId, {
    zoomControl: false,
    scrollWheelZoom: false,
    dragging: false,
    doubleClickZoom: false,
    attributionControl: false
  }).setView([7.5, -74.5], 5);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 6 }).addTo(map);

  L.circleMarker([AGUACHICA_CENTER.lat, AGUACHICA_CENTER.lng], {
    radius: 6, color: "#C8262A", fillColor: "#C8262A", fillOpacity: 1, weight: 2
  }).addTo(map);

  return map;
}

/* ---------- Subsection page: single place, zoomed in ---------- */

function buildSubsectionMap(elementId, coords, label) {
  const map = L.map(elementId, { scrollWheelZoom: false }).setView(
    [coords.lat, coords.lng], 15
  );

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  L.marker([coords.lat, coords.lng]).addTo(map).bindPopup(label).openPopup();

  return map;
}

/* ---------- Routes page: click a pin, see info in a side panel ---------- */

function buildRoutesMap(elementId, panelId) {
  const map = L.map(elementId).setView(
    [AGUACHICA_CENTER.lat, AGUACHICA_CENTER.lng], 14
  );

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  const panel = document.getElementById(panelId);

  function renderPanel(section, sub) {
    const lang = (typeof getLang === "function") ? getLang() : "es";

    const items = sub.experiences.map((exp, i) => `
      <div class="exp-item${i === 0 ? " open" : ""}">
        <button type="button" data-index="${i}">
          ${exp[lang].title}
          <span class="plus">+</span>
        </button>
        <div class="exp-body">${exp[lang].text}</div>
      </div>
    `).join("");

    panel.innerHTML = `
      <span class="panel-tag">${section[lang].title}</span>
      <h3>${sub[lang].title}</h3>
      <div class="exp-accordion">${items}</div>
      <a class="panel-link" href="${sub.page}">${lang === "en" ? "Open full page →" : "Abrir página completa →"}</a>
    `;
    panel.dataset.activeId = sub.id;

    panel.querySelectorAll(".exp-item button").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.closest(".exp-item").classList.toggle("open");
      });
    });
  }

  const markers = [];

  SECTIONS.forEach(section => {
    section.subsections.forEach(sub => {
      const marker = L.marker([sub.coords.lat, sub.coords.lng]).addTo(map);
      marker.on("click", () => renderPanel(section, sub));
      marker._sectionData = { section, sub };
      markers.push(marker);
    });
  });

  // Show the first place by default so the panel isn't empty on load
  if (SECTIONS.length && SECTIONS[0].subsections.length) {
    renderPanel(SECTIONS[0], SECTIONS[0].subsections[0]);
  }

  map._rerenderCurrentPanel = () => {
    const activeId = panel.dataset.activeId;
    const m = markers.find(mk => mk._sectionData.sub.id === activeId);
    if (m) renderPanel(m._sectionData.section, m._sectionData.sub);
  };

  return map;
}
