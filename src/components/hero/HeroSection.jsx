import { Link } from "react-router-dom";
import styles from "./HeroSection.module.css";
import BoardCard from "../BoardCard";

const boardData = [
  {
    status: "Saved",
    jobs: [
      { title: "Frontend Developer", company: "Company A" },
      { title: "Java Engineer", company: "Company B" },
    ],
  },
  {
    status: "Applied",
    jobs: [{ title: "Full-Stack Developer", company: "Company C" }],
  },
  {
    status: "Interview",
    jobs: [
      {
        title: "Backend Developer",
        company: "Company D",
        variant: "highlight",
      },
    ],
  },
  {
    status: "Offer",
    jobs: [
      { title: "Software Engineer", company: "Company E", variant: "success" },
    ],
  },
];
function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.firstColumn}>
        <p className={styles.firstText}>Job tracker for every job seeker</p>
        <h1 className={styles.title}>
          Every application, every step, in one place.
        </h1>
        <p className={styles.secondText}>
          Track each role from the first save to the final offer. Know where you
          stand, what comes next and who you need to follow up with.
        </p>
        <div className={styles.groupButton}>
          <Link to="/register" className="button-primary">
            Start tracking
          </Link>
          <Link to="/login" className="button-secondary">
            See how it works
          </Link>
        </div>
      </div>
      <div className={styles.secondColumn}>
        <div className={styles.board}>
          {boardData.map((s) => (
            <div key={s.status} className={styles.statusColumn}>
              <p className={styles.status}>{s.status}</p>
              {s.jobs.map((j) => (
                <BoardCard
                  key={j.company}
                  title={j.title}
                  company={j.company}
                  variant={j.variant}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
