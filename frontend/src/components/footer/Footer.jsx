import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <wrapper className={styles.wrapper}>
        <span className={styles.logo}>JobTrail</span>
        <span>Made by me</span>
      </wrapper>
    </footer>
  );
}

export default Footer;
