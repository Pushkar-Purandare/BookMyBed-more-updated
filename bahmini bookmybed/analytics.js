import { supabaseClient } from "./supabaseClient.js";

document.addEventListener("DOMContentLoaded", async () => {
  console.log("Analytics Page Loaded");

  // Bed Demand Chart (Bar)
  const { data: bookings, error: bookingsError } = await supabaseClient
    .from("bookings")
    .select("bed_type, booking_date");

  if (!bookingsError) {
    const bedCounts = { General: 0, ICU: 0, Test: 0 };
    bookings.forEach(b => {
      bedCounts[b.bed_type] = (bedCounts[b.bed_type] || 0) + 1;
    });

    new Chart(document.getElementById("bedDemandChart"), {
      type: "bar",
      data: {
        labels: Object.keys(bedCounts),
        datasets: [{
          label: "Bed Demand",
          data: Object.values(bedCounts),
          backgroundColor: ["#4DB6AC", "#00695C", "#80CBC4"]
        }]
      }
    });
  }

  // Disease Outbreak Chart (Pie)
  const { data: records, error: recordsError } = await supabaseClient
    .from("records")
    .select("diagnosis");

  if (!recordsError) {
    const diagnosisCounts = {};
    records.forEach(r => {
      diagnosisCounts[r.diagnosis] = (diagnosisCounts[r.diagnosis] || 0) + 1;
    });

    new Chart(document.getElementById("outbreakChart"), {
      type: "pie",
      data: {
        labels: Object.keys(diagnosisCounts),
        datasets: [{
          label: "Disease Outbreaks",
          data: Object.values(diagnosisCounts),
          backgroundColor: ["#4DB6AC", "#00695C", "#80CBC4", "#26A69A", "#B2DFDB"]
        }]
      }
    });
  }

  // Booking Trend Chart (Line)
  if (!bookingsError) {
    const trendCounts = {};
    bookings.forEach(b => {
      const date = new Date(b.booking_date).toISOString().split("T")[0];
      trendCounts[date] = (trendCounts[date] || 0) + 1;
    });

    const sortedDates = Object.keys(trendCounts).sort();
    const counts = sortedDates.map(d => trendCounts[d]);

    new Chart(document.getElementById("bookingTrendChart"), {
      type: "line",
      data: {
        labels: sortedDates,
        datasets: [{
          label: "Bookings Over Time",
          data: counts,
          borderColor: "#004D40",
          backgroundColor: "rgba(77, 182, 172, 0.2)",
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        scales: {
          x: { title: { display: true, text: "Date" } },
          y: { title: { display: true, text: "Number of Bookings" }, beginAtZero: true }
        }
      }
    });
  }
});
