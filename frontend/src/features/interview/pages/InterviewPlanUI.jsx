import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/home.scss';
import Header from '../components/Header';
import TargetJobSection from '../components/TargetJobSection';
import ProfileSection from '../components/ProfileSection';
import Footer from '../components/Footer';
import { useInterview } from '../hooks/useinterview';

const InterviewPlanUI = () => {
  const navigate = useNavigate();
  const { loading, error, handleGenerateInterviewReport } = useInterview();
  const [formData, setFormData] = useState({
    jobDescription: '',
    selfDescription: '',
    resumeFile: null,
  });

  const handleFieldChange = (event) => {
    const { name, value, files } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const interviewReport = await handleGenerateInterviewReport(formData);
    navigate(`/interview/${interviewReport._id}`);
  };

  return (
    <main className="interview-plan-ui">
      <section className="interview-shell" aria-labelledby="interview-plan-title">
        <Header />

        <form className="interview-card" onSubmit={handleSubmit}>
          <div className="interview-input-grid">
            <TargetJobSection
              value={formData.jobDescription}
              onChange={handleFieldChange}
            />
            <ProfileSection
              loading={loading}
              resumeFile={formData.resumeFile}
              selfDescription={formData.selfDescription}
              onChange={handleFieldChange}
            />
          </div>

          {error && <p className="form-error">{error}</p>}
          <Footer />
        </form>
      </section>
    </main>
  );
};

export default InterviewPlanUI;
