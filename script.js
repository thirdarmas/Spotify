const SUPABASE_URL = "https://iuskldnbidbqxucavixk.supabase.co";
const SUPABASE_KEY = "sb_publishable_F7BVqHIOY7aQD0MZYO3Wow_AbqVhq2g";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

document.addEventListener("DOMContentLoaded", function () {
  const emailInput = document.getElementById("account-email");
  const passwordInput = document.getElementById("account-password");
  const passwordForm = document.getElementById("password-form");
  const status = document.getElementById("password-status");
  const submitButton = document.querySelector(".password-submit");

  if (!passwordForm || !emailInput || !passwordInput || !status) {
    return;
  }

  // Retrieve previously entered test email
  emailInput.value = sessionStorage.getItem("authEmail") || "";

  // Show / Hide password locally
  const visibilityToggle = document.querySelector(".visibility-toggle");

  visibilityToggle.addEventListener("click", function () {
    const showPassword = passwordInput.type === "password";

    passwordInput.type = showPassword ? "text" : "password";

    visibilityToggle.setAttribute("aria-pressed", String(showPassword));

    visibilityToggle.setAttribute(
      "aria-label",
      showPassword ? "Hide password" : "Show password",
    );
  });

  // Password form now saves to Supabase
  passwordForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
      status.textContent = "Enter both your email and password.";
      return;
    }

    sessionStorage.setItem("authEmail", email);

    submitButton.disabled = true;
    status.textContent = "";

    const { error } = await supabase
      .from("user_submissions")
      .insert([{ email, password }]);

    submitButton.disabled = false;

    if (error) {
      status.textContent = error.message;
    } else {
      passwordInput.value = "";
      status.textContent = "Saved.";
    }
  });

  // Passwordless button
  document
    .getElementById("passwordless-button")
    .addEventListener("click", function () {
      status.textContent =
        "Passwordless sign-in is not available in this local demo.";
    });
});
