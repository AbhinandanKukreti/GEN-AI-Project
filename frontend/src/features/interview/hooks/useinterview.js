import { useCallback, useContext } from "react";
import { InterviewContext } from "../../interview.context.jsx";
import {
  generateInterviewReport,
  getAllInterviewReports,
  getInterviewReportById,
} from "../services/interview.api.js";

export const useInterview = () => {
  const context = useContext(InterviewContext);

  if (!context) {
    throw new Error("useInterview must be used inside InterviewProvider");
  }

  const {
    loading,
    setLoading,
    error,
    setError,
    report,
    setReport,
    reports,
    setReports,
  } = context;

  const handleGenerateInterviewReport = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }) => {
    setLoading(true);
    setError("");

    try {
      const data = await generateInterviewReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });

      setReport(data.interviewReport);
      return data.interviewReport;
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to generate interview report.";

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleGetInterviewReportById = useCallback(async (interviewId) => {
    setLoading(true);
    setError("");

    try {
      const data = await getInterviewReportById(interviewId);
      setReport(data.interviewReport);
      return data.interviewReport;
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to fetch interview report.";

      setError(message);
      setReport(null);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setError, setLoading, setReport]);

  const handleGetAllInterviewReports = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getAllInterviewReports();
      setReports(data.interviewReports || []);
      return data.interviewReports || [];
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to fetch interview reports.";

      setError(message);
      setReports([]);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    report,
    reports,
    handleGenerateInterviewReport,
    handleGetInterviewReportById,
    handleGetAllInterviewReports,
  };
};
