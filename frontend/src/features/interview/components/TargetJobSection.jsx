const TargetJobSection = ({ value, onChange }) => {
  return (
    <article className="target-job-panel input-panel">
      <div className="section-header">
        <span className="section-icon section-icon--brief" aria-hidden="true" />
        <h2 className="section-title">Target Job Description</h2>
        <span className="required-badge">Required</span>
      </div>

      <label className="sr-only" htmlFor="job-description">
        Target job description
      </label>
      <textarea
        className="job-description-input"
        id="job-description"
        name="jobDescription"
        maxLength={8000}
        required
        value={value}
        onChange={onChange}
        placeholder={`Paste the full job description here...
e.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
      />

      <div className="char-counter">{value.length} / 8000 chars</div>
    </article>
  );
};

export default TargetJobSection;
