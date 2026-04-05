import React, { useState, useEffect } from 'react';
import '../styles/LearningDashboard.css';

export default function LearningDashboard() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
    const interval = setInterval(fetchProgress, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchProgress = async () => {
    try {
      const response = await fetch('/api/progress');
      const data = await response.json();
      if (data.success) {
        setProgress(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch progress:', error);
    }
    setLoading(false);
  };

  if (loading) return <div className="dashboard">Loading progress...</div>;

  return (
    <div className="dashboard">
      <h2>Your Learning Progress</h2>

      <div className="progress-cards">
        <div className="progress-card">
          <h3>Topics Explored</h3>
          <div className="stat-value">{progress?.topicsExplored.length || 0}</div>
          <div className="stat-detail">
            {progress?.topicsExplored.map(t => (
              <span key={t} className="domain-tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="progress-card">
          <h3>Quizzes Taken</h3>
          <div className="stat-value">{progress?.quizzesTaken || 0}</div>
        </div>

        <div className="progress-card">
          <h3>Scenarios Completed</h3>
          <div className="stat-value">{progress?.scenariosCompleted || 0}</div>
        </div>

        <div className="progress-card">
          <h3>Conversation Turns</h3>
          <div className="stat-value">{progress?.conversationTurns || 0}</div>
        </div>
      </div>

      <div className="actions">
        <button onClick={() => window.location.reload()}>Refresh Progress</button>
      </div>
    </div>
  );
}
