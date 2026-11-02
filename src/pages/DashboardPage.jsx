import Board from "../components/dashboard/Board";
import ReminderSection from "../components/dashboard/ReminderSection";
import SideBar from "../components/dashboard/SideBar";
import StatusBar from "../components/dashboard/StatusBar";
import styles from "./DashboardPage.module.css";
function DashboardPage() {
  return (
    <div className={styles.layout}>
      <SideBar />
      <main className={styles.main}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <h1 className={styles.title}>Your job search</h1>
            <p className={styles.text}>
              Everything you need to find, track and follow up.
            </p>
          </div>

          <button className={`button-primary ${styles.addJob}`}>
            Add a job
          </button>
        </div>
        <StatusBar />
        <Board />
        <ReminderSection />
      </main>
    </div>
  );
}

export default DashboardPage;
