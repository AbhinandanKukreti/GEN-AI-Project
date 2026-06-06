const GenerateButton = ({ loading }) => {
  return (
    <button className="generate-button" type="submit" disabled={loading}>
      <span className="spark-icon" aria-hidden="true" />
      {loading ? "Generating Strategy..." : "Generate My Interview Strategy"}
    </button>
  );
};

export default GenerateButton;
