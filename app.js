const OVERVIEW = [47.0695, 15.4145];
const HBF = [47.0724, 15.4167];
const KOEF = [47.0666, 15.4119];

const map = L.map("map").setView(OVERVIEW, 15);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

const points = [];

function getColor(tags) {
  if (tags.railway) return "#7b0e07";                       // Red: Rail (offical ÖBB Railjet color ;)
  if (tags.amenity === "bicycle_parking") return "#6bc355"; // Green: Bike
  return "#2c5fce";                                         // Blue: Car
}

function updateStats() {
  const bounds = map.getBounds();
  let rail = 0, bike = 0, car = 0, cap = 0;

  for (const p of points) {
    if (bounds.contains(p.latlng)) {
      if (p.tags.railway) rail++;
      else if (p.tags.amenity === "bicycle_parking") bike++;
      else car++;
      if (p.tags.capacity) cap++;
    }
  }

  document.getElementById("summary").textContent =
    `Rail: ${rail} | Bike: ${bike} | Car: ${car} (Capacity tagged: ${cap})`;
}

fetch("./data/graz-rail-parking.geojson")
  .then((res) => res.json())
  .then((data) => {
    L.geoJSON(data, {
      pointToLayer: (feature, latlng) => {
        const tags = feature.properties || {};
        points.push({ latlng, tags });
        return L.circleMarker(latlng, {
          radius: tags.railway ? 8 : 9,
          color: "#222",
          fillColor: getColor(tags),
          fillOpacity: 0.9,
          weight: 1.5
        });
      },
      onEachFeature: (feature, layer) => {
        const t = feature.properties || {};
        layer.bindPopup(
          `<b>${t.name || "Unnamed"}</b><br>` +
          `Type: ${t.railway || t.amenity}<br>` +
          `Capacity: ${t.capacity || "not recorded"}<br>` +
          `Covered: ${t.covered || "not recorded"}`
        );
      }
    }).addTo(map);

    updateStats();
    map.on("moveend", updateStats);
  });

document.getElementById("btn-all").onclick = () => map.flyTo(OVERVIEW, 15);
document.getElementById("btn-hbf").onclick = () => map.flyTo(HBF, 16);
document.getElementById("btn-koef").onclick = () => map.flyTo(KOEF, 16);