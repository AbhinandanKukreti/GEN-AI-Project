const pdfParse = require("pdf-parse");
const generateInterviewReport = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");

async function extractResumeText(file) {
  if (!file?.buffer) {
    return "No resume uploaded.";
  }

  const parsedResume = await new pdfParse.PDFParse(
    Uint8Array.from(file.buffer)
  ).getText();

  return parsedResume.text || "No resume text found.";
}

async function generateInterviewReportController(req, res) {
  try {
    const { selfDescription = "", jobDescription = "" } = req.body;

    if (!jobDescription.trim()) {
      return res.status(400).json({ message: "Job description is required." });
    }

    if (!req.file && !selfDescription.trim()) {
      return res.status(400).json({
        message: "Either resume or self description is required.",
      });
    }

    const resumeText = await extractResumeText(req.file);
    const interviewReportByAi = await generateInterviewReport({
      resume: resumeText,
      selfDescription,
      jobDescription,
    });

    const interviewReport = await interviewReportModel.create({
      user: req.user._id || req.user.id,
      resume: resumeText,
      selfDescription,
      jobDescription,
      ...interviewReportByAi,
    });

    return res.status(201).json({
      message: "Interview report generated successfully.",
      interviewReport,
    });
  } catch (error) {
    console.error("Generate interview report error:", error);

    return res.status(500).json({
      message: "Failed to generate interview report.",
    });
  }
}

async function getInterviewReportByIdController(req, res) {
  try {
    const { interviewId } = req.params;
    const interviewReport = await interviewReportModel.findOne({
      _id: interviewId,
      user: req.user._id || req.user.id,
    });

    if (!interviewReport) {
      return res.status(404).json({
        message: "Interview report not found.",
      });
    }

    return res.status(200).json({
      message: "Interview report fetched successfully.",
      interviewReport,
    });
  } catch (error) {
    console.error("Fetch interview report error:", error);

    return res.status(500).json({
      message: "Failed to fetch interview report.",
    });
  }
}

async function getAllInterviewReportsController(req, res) {
  try {
    const interviewReports = await interviewReportModel
      .find({ user: req.user._id || req.user.id })
      .sort({ createdAt: -1 })
      .select("matchScore jobDescription skillGaps preparationPlan createdAt");

    return res.status(200).json({
      message: "Interview reports fetched successfully.",
      interviewReports,
    });
  } catch (error) {
    console.error("Fetch interview reports error:", error);

    return res.status(500).json({
      message: "Failed to fetch interview reports.",
    });
  }
}

module.exports = {
  generateInterviewReportController,
  getInterviewReportByIdController,
  getAllInterviewReportsController,
};
