const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const validateRegisterForm = (formData) => {
  const errors = {};
  if (!formData.fullName.trim()) {
    errors.fullName = "Full name is required";
  }
  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(formData.email.trim())) {
    errors.email = "Please enter a valid email address";
  }
  if (!formData.password.trim()) {
    errors.password = "Password is required";
  } else if (formData.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  return errors;
};

export const validateLoginForm = (formData) => {
  const errors = {};
  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(formData.email.trim())) {
    errors.email = "Please enter a valid email address";
  }
  if (!formData.password.trim()) {
    errors.password = "Password is required";
  }
  return errors;
};
