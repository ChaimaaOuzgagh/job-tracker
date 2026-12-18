import styles from "./HowItWorks.module.css";

const steps = [
  {
    number: "01",
    title: "Add a job",
    description: "Save the role, company and link in seconds.",
  },
  {
    number: "02",
    title: "Update each step",
    description: "Drag it forward as you apply, interview and negotiate.",
  },
  {
    number: "03",
    title: "Land the offer",
    description: "See your whole history and decide with a clear head.",
  },
];
function HowItWorks() {
  return (
    <section id="howItWorks" className={styles.howItWorks}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>Three steps to a calmer search</h2>
        <div className={styles.stepContainer}>
          {steps.map((step) => (
            <div key={step.number} className={styles.step}>
              <p className={styles.stepNumber}>{step.number}</p>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
