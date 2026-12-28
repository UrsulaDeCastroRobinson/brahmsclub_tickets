import React from "react";
import ResponsiveContainer from "../components/ResponsiveContainer";
import Link from "next/link";

export default function WhyBrahms() {
  return (
    <ResponsiveContainer>
      <div className="schedule-root">
        <h1 className="club-title">Why Brahms</h1>
        <p className="club-description">Content coming soon.</p>
        <Link className="back-link" href="/">← Back to Home</Link>
      </div>
    </ResponsiveContainer>
  );
}
