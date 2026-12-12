// Record local demo interactions in the browser console.
function recordEvent(eventType) {
  const eventData = {
    event: eventType,
    page: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  console.log("Simulation Event:", eventData);
}

document.addEventListener("DOMContentLoaded", function () {
  recordEvent("PAGE_VISIT");

  const emailInput = document.getElementById("account-email");
  const passwordInput = document.getElementById("account-password");
  const passwordForm = document.getElementById("password-form");
  const status = document.getElementById("password-status");

  if (!passwordForm || !emailInput || !passwordInput || !status) return;

  const savedEmail = sessionStorage.getItem("authEmail");
  if (savedEmail) {
    emailInput.value = savedEmail;
  } else {
    status.textContent = "No email was provided. Go back and enter one first.";
  }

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

  passwordForm.addEventListener("submit", function (event) {
    event.preventDefault();
    passwordInput.value = "";
    status.textContent = "Demo only: sign-in was not performed.";
  });

  document
    .getElementById("passwordless-button")
    .addEventListener("click", function () {
      status.textContent =
        "Passwordless sign-in is not available in this local demo.";
    });
});

document.addEventListener("DOMContentLoaded", function () {
  const emailForm = document.getElementById("apple-email-form");
  const emailStep = document.getElementById("apple-email-step");
  const emailInput = document.getElementById("apple-email");
  const emailStatus = document.getElementById("apple-email-status");
  const passwordStep = document.getElementById("apple-password-step");
  const confirmationEmail = document.getElementById("apple-email-confirm");
  const passwordForm = document.getElementById("apple-password-form");
  const passwordInput = document.getElementById("apple-password");
  const passwordStatus = document.getElementById("apple-password-status");
  const signInButton = passwordForm
    ? passwordForm.querySelector(".apple-signin")
    : null;
  const continueButton = emailForm
    ? emailForm.querySelector(".continue")
    : null;

  if (
    !emailForm ||
    !emailStep ||
    !emailInput ||
    !emailStatus ||
    !passwordStep ||
    !confirmationEmail ||
    !passwordForm ||
    !passwordInput ||
    !passwordStatus ||
    !signInButton ||
    !continueButton
  ) {
    return;
  }

  function updateContinueButton() {
    continueButton.disabled = !emailInput.value.trim();
  }

  emailInput.addEventListener("input", updateContinueButton);
  updateContinueButton();

  function updateSignInButton() {
    signInButton.disabled = !passwordInput.value.trim();
  }

  passwordInput.addEventListener("input", updateSignInButton);
  updateSignInButton();

  emailForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const emailOrPhone = emailInput.value.trim();
    if (!emailOrPhone) {
      emailStatus.textContent = "Enter your email or phone number.";
      emailInput.focus();
      return;
    }

    confirmationEmail.value = emailOrPhone;
    emailStep.hidden = true;
    passwordStep.hidden = false;
    passwordInput.focus();
  });

  passwordForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!passwordInput.value.trim()) {
      updateSignInButton();
      return;
    }

    passwordInput.value = "";
    updateSignInButton();
    passwordStatus.textContent =
      "Demo only: no password was saved or sent, and no sign-in was performed.";
  });

  document
    .getElementById("apple-forgot")
    .addEventListener("click", function (event) {
      event.preventDefault();
      passwordStatus.textContent =
        "Password recovery is not available in this local demo.";
    });
});

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("signup-password-form");
  const emailInput = document.getElementById("signup-email");
  const passwordInput = document.getElementById("signup-password");
  const status = document.getElementById("signup-password-status");

  if (!form || !emailInput || !passwordInput || !status) return;

  const submitButton = form.querySelector(".password-submit");
  const visibilityToggle = form.querySelector(".visibility-toggle");
  const email = sessionStorage.getItem("authEmail");

  if (email) {
    emailInput.value = email;
  } else {
    status.textContent = "No email was provided. Go back and enter one first.";
  }

  function updateSubmitButton() {
    submitButton.disabled = !passwordInput.value.trim();
  }

  passwordInput.addEventListener("input", updateSubmitButton);
  updateSubmitButton();

  visibilityToggle.addEventListener("click", function () {
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";
    visibilityToggle.setAttribute("aria-pressed", String(showPassword));
    visibilityToggle.setAttribute(
      "aria-label",
      showPassword ? "Hide password" : "Show password",
    );
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!passwordInput.value.trim()) {
      updateSubmitButton();
      return;
    }

    passwordInput.value = "";
    updateSubmitButton();
    status.textContent =
      "Demo only: no account was created and no password was saved or sent.";
  });
});

document.addEventListener("click", function (event) {
  const target = event.target.closest("button, a");

  if (!target) return;

  const eventType = target.dataset.demoEvent || "INTERFACE_CLICK";

  recordEvent(eventType);
});
