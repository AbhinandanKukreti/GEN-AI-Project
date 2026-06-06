const SelfDescription = ({ value, onChange }) => {
  return (
    <div className="self-description-section">
      <label className="field-label" htmlFor="self-description">
        Quick Self-Description
      </label>

      <textarea
        className="description-input"
        id="self-description"
        name="selfDescription"
        value={value}
        onChange={onChange}
        placeholder="Briefly describe your experience, key skills, and years of experience. If you don't have a resume handy..."
        rows="5"
      />
    </div>
  );
};

export default SelfDescription;
