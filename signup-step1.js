const roleCards = document.querySelectorAll(".role-card");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");
const continueBtn = document.getElementById("continueBtn");

const roleError = document.getElementById("roleError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const termsError = document.getElementById("termsError");
const strengthText = document.getElementById("strengthText");

const bars = [
  document.getElementById("bar1"),
  document.getElementById("bar2"),
  document.getElementById("bar3")
];

let selectedRole = "Admin";

// Role Selection
roleCards.forEach(card => {
  card.addEventListener("click", () => {
    roleCards.forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    selectedRole = card.dataset.role;
    validateForm();
  });
});

// Email Validation
function validateEmail() {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const valid = emailPattern.test(email.value.trim());
  emailError.style.display = valid || email.value === "" ? "none" : "block";
  return valid;
}

// Password Strength + Validation
function validatePassword() {
  const pass = password.value;

  const hasUpper = /[A-Z]/.test(pass);
  const hasLower = /[a-z]/.test(pass);
  const hasNumber = /[0-9]/.test(pass);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
  const hasLength = pass.length >= 8;

  let score = 0;
  if (hasLength) score++;
  if (hasUpper) score++;
  if (hasLower) score++;
  if (hasNumber) score++;
  if (hasSpecial) score++;

  bars.forEach(bar => {
    bar.style.background = "rgba(255,255,255,0.08)";
  });

  if (pass.length === 0) {
    strengthText.textContent = "Password strength";
    strengthText.style.color = "#91a0c8";
  } else if (score <= 2) {
    bars[0].style.background = "#ff7c8f";
    strengthText.textContent = "Weak password";
    strengthText.style.color = "#ff7c8f";
  } else if (score <= 4) {
    bars[0].style.background = "#a9c3ff";
    bars[1].style.background = "#a9c3ff";
    strengthText.textContent = "Medium password";
    strengthText.style.color = "#a9c3ff";
  } else {
    bars[0].style.background = "#a9c3ff";
    bars[1].style.background = "#a9c3ff";
    bars[2].style.background = "#a9c3ff";
    strengthText.textContent = "Strong password";
    strengthText.style.color = "#a9c3ff";
  }

  const valid = hasUpper && hasLower && hasNumber && hasSpecial && hasLength;
  passwordError.style.display = valid || pass === "" ? "none" : "block";
  return valid;
}

// Confirm Password
function validateConfirmPassword() {
  const valid = confirmPassword.value === password.value && confirmPassword.value !== "";
  confirmPasswordError.style.display =
    valid || confirmPassword.value === "" ? "none" : "block";
  return valid;
}

// Terms
function validateTerms() {
  termsError.style.display = terms.checked ? "none" : "block";
  return terms.checked;
}

// Role
function validateRole() {
  roleError.style.display = selectedRole ? "none" : "block";
  return selectedRole !== "";
}

// Full Form Validation
function validateForm() {
  const isRoleValid = selectedRole !== "";
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isTermsValid = terms.checked;

  continueBtn.disabled = !(isRoleValid && isEmailValid && isPasswordValid && isConfirmValid && isTermsValid);
}

// Live Validation
email.addEventListener("input", validateForm);
password.addEventListener("input", validateForm);
confirmPassword.addEventListener("input", validateForm);
terms.addEventListener("change", validateForm);

// Password Toggle
document.querySelectorAll(".toggle-password").forEach(button => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-target");
    const input = document.getElementById(targetId);
    const icon = button.querySelector("i");

    if (input.type === "password") {
      input.type = "text";
      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");
    } else {
      input.type = "password";
      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");
    }
  });
});

// Submit
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const isRoleValid = validateRole();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isTermsValid = validateTerms();

  if (isRoleValid && isEmailValid && isPasswordValid && isConfirmValid && isTermsValid) {
    localStorage.setItem("signupRole", selectedRole);
    localStorage.setItem("signupEmail", email.value);

    alert("Step 1 completed successfully!");
    window.location.href = "signup-step2.html";
  }
});