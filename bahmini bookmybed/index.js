document.addEventListener("DOMContentLoaded", () => {
  console.log("Homepage Loaded with Map");

  const map = L.map("map-container").setView([18.5204, 73.8567], 12); // Pune coords
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors"
  }).addTo(map);

  // Example marker
  L.marker([18.5204, 73.8567]).addTo(map)
    .bindPopup("Hospital Zone - Pune")
    .openPopup();

  // Toggle expand/minimize
  const toggleBtn = document.getElementById("toggleMap");
  toggleBtn.addEventListener("click", () => {
    const container = document.getElementById("map-container");
    container.classList.toggle("expanded");
    toggleBtn.textContent = container.classList.contains("expanded") ? "Minimize" : "Maximize";
    setTimeout(() => { map.invalidateSize(); }, 300);
  });
});
