const User = require("../models/user");

/**
 * Validates a password for complexity.
 * @param {string} password The password string to validate.
 * @returns {boolean} True if the password meets the complexity requirements, otherwise false.
 */
function validatePassword(password) {
  if (password.length < 8) return false;

  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[^A-Za-z0-9]/.test(password);

  return hasUppercase && hasLowercase && hasNumber && hasSpecialChar;
}


/**
 * Validates a user's role against a predefined list.
 * @param {string} role The role string to validate.
 * @returns {boolean} True if the role is a valid option, otherwise false.
 */
const validateRole = (role) => {
    const validRoles = User.schema.path('role').enumValues;
    return validRoles.includes(role);
};

/**
 * Validates an Australian phone number format.
 * @param {string} phoneNumber The phone number string to validate.
 * @returns {boolean} True if the phone number is a valid Australian format, otherwise false.
 */
const validatePhone = (phoneNumber) => {
  const cleanNumber = phoneNumber.replace(/[\s\-()]/g, '');
  // Regex to match 04xxxxxxx, +614xxxxxxx, or 614xxxxxxx
  const regex = /^(?:0?4\d{8}|\+614\d{8}|614\d{8})$/;
  return regex.test(cleanNumber);
};

/**
 * Converts a string to an integer if possible
 * @param {string} str string to turn into a number
 * @returns number based on the string provided
 */
function convertStringToNumber(str) {
  if (!isNaN(Number(str))) {
    return parseInt(str); 
  } else {
    return str;
  }
}

/**
 * Formats date to YYYY-MM-DD
 * @param {Date} date date being formatted
 * @returns String YYYY-MM-DD
 */
function formatDate(date) {
  return date.toISOString().split('T')[0];
}

module.exports = {
    formatDate,
    convertStringToNumber,
    validatePassword,
    validateRole,
    validatePhone,
};
