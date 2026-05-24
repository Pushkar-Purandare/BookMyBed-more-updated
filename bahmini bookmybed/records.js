import { supabaseClient } from "./supabaseClient.js";

document.addEventListener("DOMContentLoaded", async () => {
  console.log("Records Page Loaded");

  // Populate hospital dropdown
  const { data: hospitals, error } = await supabaseClient
    .from("hospitals")
    .select("id, name");

  if (!error) {
    const hospitalSelect = document.getElementById("recordHospital");
    hospitals.forEach(h => {
      const option = document.createElement("option");
      option.value = h.id;
      option.textContent = h.name;
      hospitalSelect.appendChild(option);
    });
  }

  // Handle record form submission
  document.getElementById("recordForm").addEventListener("submit", async e => {
    e.preventDefault();

    const recordName = document.getElementById("recordName").value.trim();
    const hospitalId = document.getElementById("recordHospital").value;
    const diagnosis = document.getElementById("diagnosis").value.trim();
    const admissionDate = document.getElementById("admissionDate").value;
    const dischargeDate = document.getElementById("dischargeDate").value;

    if (!recordName || !hospitalId || !diagnosis || !admissionDate) {
      alert("⚠️ Please fill in all required fields.");
      return;
    }

    const { error } = await supabaseClient
      .from("records")
      .insert([{
        patient_name: recordName,
        hospital_id: hospitalId,
        diagnosis: diagnosis,
        admission_date: admissionDate,
        discharge_date: dischargeDate || null
      }]);

    if (error) {
      alert("⚠️ Unable to save record. Please try again.");
    } else {
      alert("✔️ Record saved successfully.");
      loadRecords();
    }
  });

  // Load records
  async function loadRecords() {
    const { data: records, error } = await supabaseClient
      .from("records")
      .select("id, patient_name, diagnosis, admission_date, discharge_date, hospitals(name)")
      .order("id", { ascending: false });

    if (!error) {
      const tableBody = document.querySelector("#recordsTable tbody");
      tableBody.innerHTML = "";
      records.forEach(r => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${r.patient_name}</td>
          <td>${r.hospitals?.name || "Unknown"}</td>
          <td>${r.diagnosis}</td>
          <td>${r.admission_date}</td>
          <td>${r.discharge_date || "-"}</td>
          <td><button class="delete-btn" data-id="${r.id}">Delete</button></td>
        `;
        tableBody.appendChild(row);
      });

      // Delete record
      document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
          const recordId = btn.dataset.id;
          await supabaseClient.from("records").delete().eq("id", recordId);
          loadRecords();
        });
      });
    }
  }

  loadRecords();
});
