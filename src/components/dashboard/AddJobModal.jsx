import { useState } from "react";
import styles from "./AddJobModal.module.css";
function AddJobModal() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("Saved");
  return (
    <div className={styles.modal}>
      <h1 className={styles.title}>Add a job </h1>
      <form>
        <div>
          <label htmlFor="title">Job title</label>
          <input
            id="title"
            name="title"
            placeholder="Backend engineer"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            placeholder="Company name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="status">Status</label>
          <select id="status" name="status">
            <option value="saved">Saved</option>
            <option value="applied">Applied</option>
            <option value="interview">Interview</option>
            <option value="offer">Offer</option>
          </select>
        </div>
        <div>
          <button type="button">Cancel</button>
          <button type="submit">Add job</button>
        </div>
      </form>
    </div>
  );
}

export default AddJobModal;
