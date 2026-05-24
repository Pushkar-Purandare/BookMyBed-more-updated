import { supabaseClient } from "./supabaseClient.js";

document.addEventListener("DOMContentLoaded", async () => {
  console.log("Hospitals Page Loaded");

  // Fetch hospitals from Supabase
  const { data, error } = await supabaseClient
    .from("hospitals")
    .select("*");

  if (error) {
    console.error("❌ Error fetching hospitals:", error.message);
    return;
  }

  const tableBody = document.querySelector("#hospitalTable tbody");
  tableBody.innerHTML = "";

  data.forEach(hospital => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${hospital.name}</td>
      <td>${hospital.location}</td>
      <td>${hospital.beds_general}</td>
      <td>${hospital.beds_icu}</td>
      <td>${hospital.beds_test}</td>
      <td>${hospital.risk_level}</td>
      <td><button class="book-btn" data-id="${hospital.id}">Book</button></td>
    `;
    tableBody.appendChild(row);
  });

  // Search filter
  document.getElementById("searchHospital").addEventListener("input", e => {
    const searchValue = e.target.value.toLowerCase();
    [...tableBody.rows].forEach(row => {
      row.style.display = row.cells[0].textContent.toLowerCase().includes(searchValue) ? "" : "none";
    });
  });

  // Risk filter
  document.getElementById("filterRisk").addEventListener("change", e => {
    const riskValue = e.target.value;
    [...tableBody.rows].forEach(row => {
      row.style.display = !riskValue || row.cells[5].textContent === riskValue ? "" : "none";
    });
  });
});
