"use client";
import { useState } from "react";
import ResumeUpload from "@/components/ResumeUpload";
import Agent from "@/components/Agent";

export default function InterviewSetupPage() {
  const [skills, setSkills] = useState<string>("");

  return (
    <div className="setup-page">
      {/* ── PAGE HEADER ── */}
      <div className="setup-header">
        <div className="setup-header-left">
          <div className="section-label">AI Interview Setup</div>
          <h2 className="setup-title">
            Let&apos;s Prepare Your <span className="setup-title-accent">Interview</span>
          </h2>
          <p className="setup-subtitle">
            Upload your resume and we&apos;ll tailor the interview questions to your skills and target role.
          </p>
        </div>

        {/* Step indicators */}
        <div className="setup-steps">
          <div className={`setup-step ${!skills ? "setup-step-active" : "setup-step-done"}`}>
            <div className="setup-step-circle">
              {skills ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7l3 3 6-6" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : "1"}
            </div>
            <span>Upload Resume</span>
          </div>
          <div className="setup-step-line" />
          <div className={`setup-step ${skills ? "setup-step-active" : "setup-step-inactive"}`}>
            <div className="setup-step-circle">2</div>
            <span>Start Interview</span>
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="setup-content">
        {/* Resume upload card */}
        <div className="setup-card">
          <div className="setup-card-label">
            <div className="setup-card-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 2h6l4 4v8a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="#60a5fa" strokeWidth="1" fill="none" />
                <path d="M9 2v4h4M8 7v5M5.5 9.5l2.5-2.5 2.5 2.5" stroke="#60a5fa" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span>Resume Upload</span>
          </div>
          <ResumeUpload onSkillsExtracted={(extracted) => setSkills(extracted)} />
        </div>

        {/* Agent appears after skills extracted */}
        {skills && (
          <div className="setup-card setup-agent-card">
            <div className="setup-card-label">
              <div className="setup-card-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="#60a5fa" strokeWidth="1" />
                  <path d="M5 8c0-1.7 1.3-3 3-3s3 1.3 3 3" stroke="#93c5fd" strokeWidth="1" strokeLinecap="round" />
                  <circle cx="8" cy="10" r="2" fill="#3b82f6" />
                </svg>
              </div>
              <span>AI Interviewer</span>
              <div className="ready-badge">Ready</div>
            </div>
            <Agent
              userName="Candidate"
              userId="123"
              profileImage=""
              type="generate"
              extractedSkills={skills}
            />
          </div>
        )}
      </div>
    </div>
  );
}