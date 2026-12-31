// validators/user/createUser.validator.js

function createUserValidator(data) {
  const errors = [];

  // email
  if (!data.email) {
    errors.push({ field: "email", message: "Email is required" });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push({ field: "email", message: "Invalid email format" });
  }

  // password
  if (!data.password) {
    errors.push({ field: "password", message: "Password is required" });
  } else if (data.password.length < 6) {
    errors.push({
      field: "password",
      message: "Password must be at least 6 characters",
    });
  }

  // age
  if (data.age !== undefined) {
    if (typeof data.age !== "number" || data.age < 18) {
      errors.push({
        field: "age",
        message: "Age must be a number and >= 18",
      });
    }
  }

  return errors;
}

module.exports = createUserValidator;