import { Link } from "react-router-dom";
import styles from "./AuthPage.module.css";

function LoginPage() {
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
            <form className={styles.form}>
              <div className={styles.group}>
                <label htmlFor="email" className={styles.label}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="field"
                  placeholder="you@example.com"
                />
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
                  className="field"
                  placeholder="Your password"
                />
              </div>
              <button className="button-primary">Log in</button>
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
