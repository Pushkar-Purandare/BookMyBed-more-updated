import { supabaseClient } from "./supabaseClient.js";

document.addEventListener("DOMContentLoaded", () => {
  console.log("Login/Register Page Loaded");

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const registerCard = document.getElementById("registerCard");
  const showRegister = document.getElementById("showRegister");
  const showLogin = document.getElementById("showLogin");

  const loginRole = document.getElementById("loginRole");
  const registerRole = document.getElementById("registerRole");
  const hospitalFields = document.getElementById("hospitalFields");

  // Toggle between login and register
  showRegister.addEventListener("click", e => {
    e.preventDefault();
    loginForm.parentElement.classList.add("hidden");
    registerCard.classList.remove("hidden");
  });
  showLogin.addEventListener("click", e => {
    e.preventDefault();
    registerCard.classList.add("hidden");
    loginForm.parentElement.classList.remove("hidden");
  });

  // Show hospital fields only if "Hospital" is selected
  registerRole.addEventListener("change", e => {
    hospitalFields.classList.toggle("hidden", e.target.value !== "hospital");
  });

  // Handle login
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const role = loginRole.value;

    if (role === "patient") {
      // Use Supabase Auth for patients
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        alert("⚠️ Patient login failed. Please check your credentials.");
      } else {
        alert("✔️ Patient login successful. Redirecting...");
        window.location.href = "records.html"; // patient dashboard
      }
    } else {
      // Hospitals table lookup
      const { data, error } = await supabaseClient
        .from("hospitals")
        .select("*")
        .eq("email", email)
        .eq("password_hash", password) // ideally hash check
        .single();

      if (error || !data) {
        alert("⚠️ Hospital login failed. Please check credentials.");
      } else {
        localStorage.setItem("hospitalSession", JSON.stringify(data));
        alert("✔️ Hospital login successful. Redirecting...");
        window.location.href = "hospital-dashboard.html";
      }
    }
  });

  // Handle registration
  registerForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();
    const role = registerRole.value;

    if (role === "patient") {
      // Supabase Auth signup
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password
      });

      if (error) {
        alert("⚠️ Patient registration failed: " + error.message);
      } else {
        alert("✔️ Patient registered. Check your email for confirmation.");
        registerCard.classList.add("hidden");
        loginForm.parentElement.classList.remove("hidden");
      }
    } else {
      // Hospital registration
      const general = parseInt(document.getElementById("general_total").value) || 0;
      const icu = parseInt(document.getElementById("icu_total").value) || 0;
      const test = parseInt(document.getElementById("test_total").value) || 0;

      const hospital = {
        name: document.getElementById("hospitalName").value.trim(),
        location: document.getElementById("hospitalLocation").value.trim(),
        email,
        password_hash: password, // ideally hash
        general_total: general,
        general_available: general,
        icu_total: icu,
        icu_available: icu,
        test_total: test,
        test_available: test,
        total_beds: general + icu + test   // ✅ required field
      };

      const { data, error } = await supabaseClient.from("hospitals").insert([hospital]);

      if (error) {
        alert("⚠️ Hospital registration failed: " + error.message);
      } else {
        alert("✔️ Hospital registered successfully!");
        registerCard.classList.add("hidden");
        loginForm.parentElement.classList.remove("hidden");
      }
    }
  });
});
