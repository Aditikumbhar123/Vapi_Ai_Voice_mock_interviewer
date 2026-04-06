"use client";
import { useState, useRef } from "react";

export default function ResumeUpload({
  onSkillsExtracted,
}: {
  onSkillsExtracted: (skills: string) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File | null) => {
    if (f && f.type === "application/pdf") {
      setFile(f);
      setDone(false);
    } else if (f) {
      alert("Only PDF files are supported.");
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a PDF file first.");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/extract-skills", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.skills) {
        onSkillsExtracted(data.skills);
        setDone(true);
      } else {
        throw new Error(data.error || "Failed to extract skills");
      }
    } catch (error: any) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-upload">
      {/* Drop zone */}
      <div
        className={`drop-zone ${dragOver ? "drop-zone-active" : ""} ${file ? "drop-zone-filled" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFile(e.dataTransfer.files?.[0] || null);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0] || null)}
        />

        {file ? (
          <div className="drop-zone-file">
            <div className="file-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="4" y="2" width="16" height="20" rx="2" stroke="#3b82f6" strokeWidth="1.2" fill="none" />
                <path d="M16 2v6h6" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M8 12h8M8 16h5" stroke="#60a5fa" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>
            <div className="file-info">
              <span className="file-name">{file.name}</span>
              <span className="file-size">{(file.size / 1024).toFixed(1)} KB · PDF</span>
            </div>
            <button
              className="file-remove"
              onClick={(e) => { e.stopPropagation(); setFile(null); setDone(false); }}
            >
              ✕
            </button>
          </div>
        ) : (
          <div className="drop-zone-empty">
            <div className="drop-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 22V10M10 16l6-6 6 6" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="2" y="2" width="28" height="28" rx="6" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4 2" />
              </svg>
            </div>
            <p className="drop-text">Drop your resume here or <span className="drop-link">browse</span></p>
            <p className="drop-hint">PDF files only · Max 5MB</p>
          </div>
        )}
      </div>

      {/* Upload button */}
      <button
        onClick={handleUpload}
        disabled={!file || loading || done}
        className={`upload-btn ${done ? "upload-btn-done" : ""}`}
      >
        {loading ? (
          <span className="upload-btn-inner">
            <span className="upload-spinner" />
            Analysing Resume...
          </span>
        ) : done ? (
          <span className="upload-btn-inner">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Skills Extracted — Select a Role Below
          </span>
        ) : (
          <span className="upload-btn-inner">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 11V3M4 7l4-4 4 4M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Extract Skills from Resume
          </span>
        )}
      </button>
    </div>
  );
}