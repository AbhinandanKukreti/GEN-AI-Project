import GenerateButton from './GenerateButton';
import ResumeUpload from './ResumeUpload';
import SelfDescription from './SelfDescription';

const ProfileSection = ({ loading, resumeFile, selfDescription, onChange }) => {
  return (
    <article className="profile-panel input-panel">
      <div className="section-header">
        <span className="section-icon section-icon--profile" aria-hidden="true" />
        <h2 className="section-title">Your Profile</h2>
      </div>

      <ResumeUpload resumeFile={resumeFile} onChange={onChange} />

      <div className="divider">
        <span>or</span>
      </div>

      <SelfDescription value={selfDescription} onChange={onChange} />

      <p className="notice">
        <span className="notice-dot" aria-hidden="true" />
        Either a Resume or a Self Description is required to generate a personalized plan.
      </p>

      <GenerateButton loading={loading} />
    </article>
  );
};

export default ProfileSection;
