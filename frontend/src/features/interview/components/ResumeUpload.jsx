const ResumeUpload = ({ resumeFile, onChange }) => {
  return (
    <div className="resume-upload-section">
      <label className="field-label" htmlFor="resume-input">
        Upload Resume <span>Optional</span>
      </label>

      <label className="file-drop-zone" htmlFor="resume-input">
        <span className="upload-cloud" aria-hidden="true" />
        <strong>{resumeFile ? resumeFile.name : "Click to upload or drag & drop"}</strong>
        <small>PDF / Max 3MB</small>
      </label>

      <input
        type="file"
        id="resume-input"
        name="resumeFile"
        className="file-input"
        accept=".pdf"
        onChange={onChange}
      />
    </div>
  );
};

export default ResumeUpload;
