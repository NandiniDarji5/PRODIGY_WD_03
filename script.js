function checkPassword() {
  const password = document.getElementById("password").value;
  const strengthText = document.getElementById("strength-text");

  // Criteria flags
  const lengthFlag = password.length >= 8;
  const upperFlag = /[A-Z]/.test(password);
  const lowerFlag = /[a-z]/.test(password);
  const numberFlag = /[0-9]/.test(password);
  const specialFlag = /[!@#$%^&*]/.test(password);

  // Set requirement status
  updateStatus("length", lengthFlag);
  updateStatus("uppercase", upperFlag);
  updateStatus("lowercase", lowerFlag);
  updateStatus("number", numberFlag);
  updateStatus("special", specialFlag);

  // Count how many criteria passed
  const passed = [lengthFlag, upperFlag, lowerFlag, numberFlag, specialFlag].filter(Boolean).length;

  // Evaluate strength
  if (passed <= 2) {
    strengthText.textContent = "Strength: Weak";
    strengthText.className = "weak";
  } else if (passed === 3 || passed === 4) {
    strengthText.textContent = "Strength: Medium";
    strengthText.className = "medium";
  } else {
    strengthText.textContent = "Strength: Strong";
    strengthText.className = "strong";
  }
}

function updateStatus(id, isValid) {
  const element = document.getElementById(id);
  element.className = isValid ? "valid" : "invalid";
}
