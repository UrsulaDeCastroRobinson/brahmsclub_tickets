import React from "react";
import ResponsiveContainer from "../components/ResponsiveContainer";
import Link from "next/link";

export default function People() {
  return (
    <ResponsiveContainer>
      <div className="schedule-root">
        <h1 className="club-title">People</h1>
        <p className="club-description">Content coming soon.</p>
        <Link className="back-link" href="/">← Back to Home</Link>
      </div>
    </ResponsiveContainer>
  );
}
