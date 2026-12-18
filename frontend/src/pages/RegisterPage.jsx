import styles from "./AuthPage.module.css";
import { Link } from "react-router-dom";

function RegisterPage() {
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
            <form className={styles.form}>
              <div className={styles.group}>
                <label htmlFor="fullname" className={styles.label}>
                  Full name
                </label>
                <input
                  id="fullname"
                  type="text"
                  className="field"
                  placeholder="Your name"
                />
              </div>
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
                  <span className={styles.passwordlimit}>
                    At least 8 characters
                  </span>
                </div>
                <input
                  id="password"
                  type="password"
                  className="field"
                  placeholder="Create a password"
                />
              </div>
              <button className="button-primary">Create account</button>
            </form>
            <p className={styles.newer}>
              Already have an account?
              <span>
                <Link to="/register" className={styles.switchLink}>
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
