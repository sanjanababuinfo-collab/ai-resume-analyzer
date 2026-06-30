export interface ResumeAnalysis {
  reportId: string;
  title: string;
  date: string;
  score: number;
  skills: string[];
  keywords: string[];
  summary: string;
}

export interface ReportSummary {
  id: string;
  title: string;
  date: string;
  score: number;
}

const REPORT_STORAGE_KEY = "ai-resume-analyzer-reports";

function getStoredReports(): ResumeAnalysis[] {
  if (typeof window === "undefined") {
    return [];
  }

  const stored = window.localStorage.getItem(REPORT_STORAGE_KEY);
  if (!stored) return [];

  try {
    return JSON.parse(stored) as ResumeAnalysis[];
  } catch {
    return [];
  }
}

function saveReports(reports: ResumeAnalysis[]) {
  window.localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(reports));
}

export async function analyzeResume(file: File): Promise<ResumeAnalysis> {
  const fileType = file.name.split(".").pop()?.toLowerCase() || "resume";
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const title = `${file.name.replace(/\.[^.]+$/, "")} Analysis`;
  const score = Math.min(95, Math.max(60, Math.round(70 + file.name.length % 25)));

  const analysis: ResumeAnalysis = {
    reportId: id,
    title,
    date: new Date().toLocaleDateString(),
    score,
    skills: ["JavaScript", "React", "Node.js", "ATS Optimization"],
    keywords: ["resume optimization", "ATS-friendly", "skill extraction"],
    summary: `Your ${fileType.toUpperCase()} resume is ready for improvement. Highlight relevant achievements, simplify section titles, and include more role-specific keywords to improve ATS match.`,
  };

  const reports = getStoredReports();
  saveReports([analysis, ...reports]);
  await new Promise((resolve) => setTimeout(resolve, 500));
  return analysis;
}

export async function fetchReports(): Promise<ReportSummary[]> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return getStoredReports().map(({ reportId, title, date, score }) => ({
    id: reportId,
    title,
    date,
    score,
  }));
}

export async function fetchReportDetails(reportId: string): Promise<ResumeAnalysis | null> {
  const reports = getStoredReports();
  return reports.find((item) => item.reportId === reportId) ?? null;
}

export async function downloadReport(reportId: string): Promise<void> {
  const report = await fetchReportDetails(reportId);
  if (!report) {
    throw new Error("Report not found");
  }

  const content = `Report Title: ${report.title}\nDate: ${report.date}\nScore: ${report.score}\n\nSummary:\n${report.summary}\n\nSkills:\n${report.skills.join(", ")}\n\nKeywords:\n${report.keywords.join(", ")}`;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${report.title.replace(/\s+/g, "-")}.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
