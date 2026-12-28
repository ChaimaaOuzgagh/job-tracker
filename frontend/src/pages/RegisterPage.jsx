import { useState } from "react";
import styles from "./AuthPage.module.css";
import { Link } from "react-router-dom";
import { validateRegisterForm } from "../utils/authValidation";
import { registerUser } from "../services/authService";

function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    setSuccess(false);
    const validationErrors = validateRegisterForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    try {
      setIsLoading(true);
      await registerUser(formData);
      setFormData({
        fullName: "",
        email: "",
        password: "",
      });
      setSuccess(true);
    } catch (error) {
      setApiError(
        error.response?.data.error ||
          "Unable to create your account. Please try again.",
      );
      setSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <main className={styles.authPage}>
      <div className={styles.formColumn}>
        <Link to="/" className={styles.logo}>
          JobTrail
        </Link>
        <div className={styles.formArea}>
          <div className={styles.formBox}>
            <div className={styles.heading}>
              <h1 className={styles.title}>Create your account</h1>
              <p className={styles.text}>
                Start tracking your job search in a minute.{" "}
              </p>
            </div>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.group}>
                <label htmlFor="fullName" className={styles.label}>
                  Full name
                </label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="field"
                  placeholder="Your name"
                  aria-invalid={!!errors.fullName}
                  aria-describedby={
                    errors.fullName ? "fullName-error" : undefined
                  }
                />
                {errors.fullName && (
                  <p id="fullName-error" className={styles.errorMessage}>
                    {errors.fullName}
                  </p>
                )}
              </div>
              <div className={styles.group}>
                <label htmlFor="email" className={styles.label}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="field"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className={styles.errorMessage}>
                    {errors.email}
                  </p>
                )}
              </div>
              <div className={styles.group}>
                <div className={styles.labelPassword}>
                  <label htmlFor="password" className={styles.label}>
                    Password{" "}
                  </label>
                  <span className={styles.passwordlimit}>
                    At least 8 characters
                  </span>
                </div>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="field"
                  placeholder="Create a password"
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                />
                {errors.password && (
                  <p id="password-error" className={styles.errorMessage}>
                    {errors.password}
                  </p>
                )}
              </div>
              {apiError && (
                <p role="alert" className={styles.errorMessage}>
                  {apiError}
                </p>
              )}

              {success && <p role="status">Account created successfully!</p>}
              <button
                type="submit"
                className="button-primary"
                disabled={isLoading}>
                {isLoading ? "Creating account..." : "Create account"}
              </button>
            </form>
            <p className={styles.newer}>
              Already have an account?
              <span>
                <Link to="/login" className={styles.switchLink}>
                  {" "}
                  Log in
                </Link>
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className={styles.panelColumn}>
        <h2 className={styles.panelTitle}>Your search, finally organized.</h2>
        <p className={styles.panelText}>
          Save roles, follow each step and never miss a follow-up.
        </p>
      </div>
    </main>
  );
}

export default RegisterPage;
