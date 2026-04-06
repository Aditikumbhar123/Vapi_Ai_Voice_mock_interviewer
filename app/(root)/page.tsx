import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import InterviewCard from "@/components/InterviewCard";
import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getLatestInterviews,
} from "@/lib/actions/general.action";

async function Home() {
  const user = await getCurrentUser();

  const userInterviews = await getInterviewsByUserId(user?.id!);

  


  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-cta">
        {/* Animated grid lines background */}
        <div className="hero-grid" aria-hidden="true" />

        {/* Glowing orb accent */}
        <div className="hero-orb" aria-hidden="true" />

        <div className="hero-content">
          {/* Logo + brand */}
          <div className="hero-brand">
            <div className="brand-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="13" stroke="#60a5fa" strokeWidth="1.5" />
                <path
                  d="M8 14 C8 10 11 7 14 7 C17 7 20 10 20 14"
                  stroke="#93c5fd"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="14" cy="17" r="3" fill="#3b82f6" />
                <circle cx="14" cy="17" r="1.5" fill="#93c5fd" />
              </svg>
            </div>
            <span className="brand-name">NexInterview<span className="brand-dot">.ai</span></span>
          </div>

          <h1 className="hero-title">
            Ace Your Next Interview<br />
            <span className="hero-title-accent">with AI-Powered Practice</span>
          </h1>

          <p className="hero-description">
            Upload your resume, choose your role, and practice with a voice AI interviewer
            that asks questions tailored to your skills — then delivers instant feedback.
          </p>

          {/* Stats row */}
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">15+</span>
              <span className="stat-label">Job Roles</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="stat-number">Real-time</span>
              <span className="stat-label">Voice AI</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="stat-number">Instant</span>
              <span className="stat-label">Feedback</span>
            </div>
          </div>

          <div className="hero-actions">
            <Button asChild className="btn-primary hero-btn">
              <Link href="/interview/setup">Start Practicing →</Link>
            </Button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <div className="hero-image-ring" />
            <Image
              src="/robot.jpeg"
              alt="AI Interviewer"
              width={340}
              height={340}
              className="hero-robot"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-it-works">
        <div className="section-label">How it works</div>
        <div className="steps-row">
          {[
            { n: "01", title: "Upload Resume", desc: "Drop your PDF and we extract your skills automatically." },
            { n: "02", title: "Pick a Role", desc: "Select your target role and experience level." },
            { n: "03", title: "Interview Live", desc: "Talk with the AI interviewer via real-time voice." },
            { n: "04", title: "Get Feedback", desc: "Review your score and detailed improvement tips." },
          ].map((step) => (
            <div className="step-card" key={step.n}>
              <span className="step-number">{step.n}</span>
              <h4 className="step-title">{step.title}</h4>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      

      
    </>
  );
}

export default Home;