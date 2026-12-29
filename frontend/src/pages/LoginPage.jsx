import { Link, useNavigate } from "react-router-dom";
import styles from "./AuthPage.module.css";
import { useState } from "react";
import { loginUser } from "../services/authService";
import { validateLoginForm } from "../utils/authValidation";
import useAuth from "../hooks/useAuth";
function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { value, name } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    const validationErrors = validateLoginForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    try {
      setIsLoading(true);
      const { token } = await loginUser(formData);
      login(token);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setApiError(
        error.response?.data?.error ||
          "Unable to connect to your account. Please try again.",
      );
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
              <h1 className={styles.title}>Welcome back</h1>
              <p className={styles.text}>
                Log in to pick up your job search where you left it.
              </p>
            </div>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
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
                  <a href="#" className={styles.switchLink}>
                    Forgot password?
                  </a>
                </div>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="field"
                  placeholder="Your password"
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
              <button
                type="submit"
                className="button-primary"
                disabled={isLoading}>
                {isLoading ? "Logging in..." : "Log in"}
              </button>
            </form>
            <p className={styles.newer}>
              New to JobTrail?
              <span>
                <Link to="/register" className={styles.switchLink}>
                  {" "}
                  Create an account
                </Link>
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className={styles.panelColumn}>
        <h2 className={styles.panelTitle}>Every application, every step.</h2>
        <p className={styles.panelText}>
          Your saved roles, interviews and follow-ups are waiting for you.
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
