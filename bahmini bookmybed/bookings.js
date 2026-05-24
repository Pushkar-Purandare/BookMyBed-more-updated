import { supabaseClient } from "./supabaseClient.js";

document.addEventListener("DOMContentLoaded", async () => {
  console.log("Bookings Page Loaded");

  // Populate hospital dropdown
  const { data: hospitals, error } = await supabaseClient
    .from("hospitals")
    .select("id, name");

  if (!error) {
    const hospitalSelect = document.getElementById("hospitalSelect");
    hospitals.forEach(h => {
      const option = document.createElement("option");
      option.value = h.id;
      option.textContent = h.name;
      hospitalSelect.appendChild(option);
    });
  }

  // Handle booking form submission
  document.getElementById("bookingForm").addEventListener("submit", async e => {
    e.preventDefault();

    const patientName = document.getElementById("patientName").value.trim();
    const patientAge = parseInt(document.getElementById("patientAge").value, 10);
    const hospitalId = document.getElementById("hospitalSelect").value;
    const bedType = document.getElementById("bedType").value;

    // Validation
    if (!patientName) {
      alert("⚠️ Please provide the patient’s full name before proceeding.");
      return;
    }
    if (!/^[a-zA-Z\s]+$/.test(patientName)) {
      alert("⚠️ The patient’s name must contain only alphabetic characters.");
      return;
    }
    if (isNaN(patientAge) || patientAge < 0 || patientAge > 120) {
      alert("⚠️ Age must be a valid number between 0 and 120 years.");
      return;
    }
    if (!hospitalId) {
      alert("⚠️ Kindly select a hospital from the list to continue.");
      return;
    }

    // Insert booking into Supabase
    const { data, error } = await supabaseClient
      .from("bookings")
      .insert([{
        patient_name: patientName,
        patient_age: patientAge,
        hospital_id: hospitalId,
        bed_type: bedType
      }]);

    if (error) {
      alert("⚠️ Unable to complete the booking. Please try again or contact support.");
    } else {
      alert("✔️ Your booking has been confirmed successfully.");
      loadBookings();
    }
  });

  // Load bookings
  async function loadBookings() {
    const { data: bookings, error } = await supabaseClient
      .from("bookings")
      .select("id, patient_name, bed_type, booking_date, status, hospitals(name)")
      .order("id", { ascending: false });

    if (!error) {
      const tableBody = document.querySelector("#bookingsTable tbody");
      tableBody.innerHTML = "";
      bookings.forEach(b => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${b.patient_name}</td>
          <td>${b.hospitals?.name || "Unknown"}</td>
          <td>${b.bed_type}</td>
          <td>${b.booking_date}</td>
          <td>${b.status}</td>
          <td><button class="cancel-btn" data-id="${b.id}">Cancel</button></td>
        `;
        tableBody.appendChild(row);
      });

      // Cancel booking
      document.querySelectorAll(".cancel-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
          const bookingId = btn.dataset.id;
          await supabaseClient.from("bookings").delete().eq("id", bookingId);
          loadBookings();
        });
      });
    }
  }

  loadBookings();
});
