"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { vapi } from "@/lib/vapi.sdk";

enum CallStatus {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

interface AgentProps {
  userName: string;
  userId: string;
  extractedSkills?: string;
}

interface Report {
  overallScore: number;
  grade: string;
  summary: string;
  categoryScores: {
    communicationSkills: number;
    technicalKnowledge: number;
    problemSolving: number;
    confidenceAndClarity: number;
    roleRelevance: number;
  };
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  hiringRecommendation: string;
}

const categoryLabels: Record<string, string> = {
  communicationSkills: "Communication",
  technicalKnowledge: "Technical Knowledge",
  problemSolving: "Problem Solving",
  confidenceAndClarity: "Confidence & Clarity",
  roleRelevance: "Role Relevance",
};

function ScoreBar({ score }: { score: number }) {
  const color =
    score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  return (
    <div className="score-bar-track">
      <div
        className="score-bar-fill"
        style={{ width: `${score}%`, background: color }}
      />
    </div>
  );
}

export default function Agent({ userName, userId, extractedSkills }: AgentProps) {
  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [messages, setMessages] = useState<string[]>([]);
  const [lastMessage, setLastMessage] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [targetRole, setTargetRole] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [generatingReport, setGeneratingReport] = useState(false);

  useEffect(() => {
    vapi.on("call-start", () => setCallStatus(CallStatus.ACTIVE));

    vapi.on("call-end", async () => {
      setCallStatus(CallStatus.FINISHED);
    });

    vapi.on("message", (msg) => {
      if (msg.type === "transcript" && msg.transcriptType === "final") {
        setMessages((prev) => [...prev, msg.transcript]);
        setLastMessage(msg.transcript);
      }
    });

    vapi.on("speech-start", () => setIsSpeaking(true));
    vapi.on("speech-end", () => setIsSpeaking(false));
    vapi.on("error", (err) => console.error("Vapi Error:", err));

    return () => { vapi.removeAllListeners(); };
  }, []);

  // Generate report when call finishes and we have messages
  useEffect(() => {
    if (callStatus === CallStatus.FINISHED && messages.length > 0) {
      generateReport();
    }
  }, [callStatus]);

  const generateReport = async () => {
    setGeneratingReport(true);
    try {
      const res = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcript: messages,
          targetRole: targetRole || "General",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setReport(data.report);
      } else {
        console.error("Report error:", data.error);
      }
    } catch (err) {
      console.error("Failed to generate report:", err);
    } finally {
      setGeneratingReport(false);
    }
  };

  const startInterview = async () => {
    setCallStatus(CallStatus.CONNECTING);
    setReport(null);
    setMessages([]);
    try {
      await vapi.start("669c7e41-2206-4417-9916-67d6aecb8bd8", {
        variableValues: {
          username: userName,
          userid: userId,
          skills: extractedSkills || "No skills provided",
          targetRole: targetRole,
          roleLevel: "Mid",
        },
      });
    } catch (error) {
      console.error("Start error:", error);
      alert("Cannot start interview");
      setCallStatus(CallStatus.INACTIVE);
    }
  };

  const stopInterview = () => {
    vapi.stop();
    setCallStatus(CallStatus.FINISHED);
  };

  const gradeColor = (grade: string) => {
    const map: Record<string, string> = {
      A: "#22c55e", B: "#60a5fa", C: "#f59e0b", D: "#f97316", F: "#ef4444",
    };
    return map[grade] || "#60a5fa";
  };

  const recommendationColor = (rec: string) => {
    if (rec.includes("Strong Yes")) return "#22c55e";
    if (rec.includes("Yes")) return "#60a5fa";
    if (rec.includes("Maybe")) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <>
      {/* Role selector */}
      <div className="flex flex-col items-center gap-3 mb-4">
        <label className="text-sm font-medium text-white">Select Interview Role</label>
        <select
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
          className="border border-gray-600 rounded p-2 bg-gray-800 text-white w-64"
          disabled={callStatus !== CallStatus.INACTIVE}
        >
          <option value="" disabled>-- Select a Role --</option>
          <option value="Software Engineer">Software Engineer</option>
          <option value="Backend Engineer">Backend Engineer</option>
          <option value="Frontend Engineer">Frontend Engineer</option>
          <option value="Full Stack Developer">Full Stack Developer</option>
          <option value="Data Scientist">Data Scientist</option>
          <option value="Machine Learning Engineer">Machine Learning Engineer</option>
          <option value="Data Analyst">Data Analyst</option>
          <option value="Product Manager">Product Manager</option>
        </select>
      </div>

      {/* Interview cards */}
      <div className="call-view">
        <div className="card-interviewer">
          <div className="avatar">
            {isSpeaking && <span className="animate-speak" />}
            <Image
              src="/ai_interviewer.jpeg"
              alt="AI Interviewer"
              width={120}
              height={120}
              className="rounded-full object-cover size-full"
            />
          </div>
          <h3>AI Interviewer</h3>
        </div>

        <div className="card-border">
          <div className="card-content">
            <div className="avatar">
              <Image
                src="/candidate.jpeg"
                alt="Candidate"
                width={120}
                height={120}
                className="rounded-full object-cover size-full"
              />
            </div>
            <h3>{userName}</h3>
          </div>
        </div>
      </div>

      {/* Transcript */}
      {lastMessage && (
        <div className="transcript-border">
          <div className="transcript">
            <p>{lastMessage}</p>
          </div>
        </div>
      )}

      {/* Call / End button */}
      <div className="w-full flex justify-center mt-4">
        {callStatus !== CallStatus.ACTIVE ? (
          <button
            className="btn-call"
            onClick={startInterview}
            disabled={callStatus === CallStatus.CONNECTING}
          >
            {callStatus === CallStatus.CONNECTING ? "Connecting..." : "Call"}
          </button>
        ) : (
          <button className="btn-disconnect" onClick={stopInterview}>
            End
          </button>
        )}
      </div>

      {/* ── REPORT ── */}
      {callStatus === CallStatus.FINISHED && (
        <div className="report-wrapper">

          {/* Generating state */}
          {generatingReport && (
            <div className="report-loading">
              <div className="report-spinner" />
              <p>Analysing your interview and generating report...</p>
            </div>
          )}

          {/* Report content */}
          {report && !generatingReport && (
            <div className="report">

              {/* Header */}
              <div className="report-header">
                <div className="report-header-left">
                  <div className="section-label">Interview Complete</div>
                  <h2 className="report-title">Performance Report</h2>
                  <p className="report-role">{targetRole} Interview</p>
                </div>

                {/* Score circle */}
                <div className="report-score-circle">
                  <svg viewBox="0 0 100 100" className="score-svg">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#1e3a5f" strokeWidth="8" />
                    <circle
                      cx="50" cy="50" r="42" fill="none"
                      stroke={gradeColor(report.grade)}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${(report.overallScore / 100) * 264} 264`}
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="score-inner">
                    <span className="score-number">{report.overallScore}</span>
                    <span className="score-label">/ 100</span>
                  </div>
                </div>
              </div>

              {/* Grade + Recommendation */}
              <div className="report-badges">
                <div className="report-badge" style={{ borderColor: gradeColor(report.grade), color: gradeColor(report.grade) }}>
                  Grade: {report.grade}
                </div>
                <div className="report-badge" style={{ borderColor: recommendationColor(report.hiringRecommendation), color: recommendationColor(report.hiringRecommendation) }}>
                  {report.hiringRecommendation}
                </div>
              </div>

              {/* Summary */}
              <div className="report-section">
                <h4 className="report-section-title">Overall Summary</h4>
                <p className="report-summary">{report.summary}</p>
              </div>

              {/* Category scores */}
              <div className="report-section">
                <h4 className="report-section-title">Category Breakdown</h4>
                <div className="report-categories">
                  {Object.entries(report.categoryScores).map(([key, score]) => (
                    <div className="report-category" key={key}>
                      <div className="category-header">
                        <span className="category-name">{categoryLabels[key]}</span>
                        <span className="category-score">{score}/100</span>
                      </div>
                      <ScoreBar score={score} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths + Weaknesses */}
              <div className="report-two-col">
                <div className="report-section">
                  <h4 className="report-section-title strengths-title">
                    <span className="dot dot-green" /> Strengths
                  </h4>
                  <ul className="report-list">
                    {report.strengths.map((s, i) => (
                      <li key={i} className="report-list-item report-list-strength">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="report-section">
                  <h4 className="report-section-title weaknesses-title">
                    <span className="dot dot-red" /> Areas to Improve
                  </h4>
                  <ul className="report-list">
                    {report.weaknesses.map((w, i) => (
                      <li key={i} className="report-list-item report-list-weakness">
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Suggestions */}
              <div className="report-section">
                <h4 className="report-section-title">
                  <span className="dot dot-blue" /> Suggestions to Improve
                </h4>
                <div className="report-suggestions">
                  {report.suggestions.map((s, i) => (
                    <div key={i} className="report-suggestion">
                      <span className="suggestion-number">{String(i + 1).padStart(2, "0")}</span>
                      <p>{s}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Retry button */}
              <div className="w-full flex justify-center mt-4">
                <button
                  className="btn-primary px-8 py-3 rounded-full font-semibold text-sm"
                  onClick={() => {
                    setReport(null);
                    setMessages([]);
                    setLastMessage("");
                    setCallStatus(CallStatus.INACTIVE);
                  }}
                >
                  Start New Interview
                </button>
              </div>

            </div>
          )}
        </div>
      )}
    </>
  );
}