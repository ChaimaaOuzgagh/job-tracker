import styles from "./FeatureSection.module.css";

const features = [
  {
    title: "Pipeline board",
    description:
      "Move each application through saved, applied, interview and offer.",
  },
  {
    title: "Notes and contacts",
    description:
      "Keep recruiter names, interview notes and job links beside each role.",
  },
  {
    title: "Follow-up reminders",
    description: "Set a date and never let a promising application go quiet.",
  },
  {
    title: "Your own account",
    description: "Sign in and keep your search private, on any device.",
  },
];

function FeatureSection() {
  return (
    <section id="features" className={styles.featureSection}>
      <div className={styles.wrapper}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Built for the whole search</h1>
          <p className={styles.text}>
            Job hunting is dozens of small moving parts. JobTrail keeps them all
            visible.
          </p>
        </div>
        <div className={styles.features}>
          {features.map((feature) => (
            <div className={styles.featureCard}>
              <h2 className={styles.featureTitle}>{feature.title}</h2>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;
