// Validation utilities
function validateEmail(email) {
  return email.includes("@");
}

function sanitizeInput(input) {
  return input.replace(/[<>]/g, "");
}

function validatePassword(password) {
  return password.length >= 8;
}

function sanitizeInput(input) {
  return input.replace(/[<>]/g, "");
}

module.exports = { validateEmail };
