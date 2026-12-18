import { useState } from "react";
import AddJobModal from "../components/dashboard/AddJobModal";
import Board from "../components/dashboard/Board";
import ReminderSection from "../components/dashboard/ReminderSection";
import SideBar from "../components/dashboard/SideBar";
import StatusBar from "../components/dashboard/StatusBar";
import styles from "./DashboardPage.module.css";
function DashboardPage() {
  const [openModal, setOpenModal] = useState(false);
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

          <button
            className={`button-primary ${styles.addJob}`}
            onClick={() => setOpenModal(true)}>
            Add a job
          </button>
        </div>
        <StatusBar />
        <Board />
        <ReminderSection />
        <AddJobModal open={openModal} setOpen={setOpenModal} />
      </main>
    </div>
  );
}

export default DashboardPage;
