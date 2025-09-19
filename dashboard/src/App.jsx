import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const API_BASE = '/api';

function App() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, assessmentsRes] = await Promise.all([
        axios.get(`${API_BASE}/analytics/stats`),
        axios.get(`${API_BASE}/users`),
        axios.get(`${API_BASE}/assessments`)
      ]);
      
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setAssessments(assessmentsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="container">
      <div className="header">
        <h1>KRIDA AI Dashboard</h1>
        <p>Sports talent assessment analytics</p>
      </div>

      {error && <div className="error">{error}</div>}

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.totalVideos}</div>
            <div className="stat-label">Videos Uploaded</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.totalAssessments}</div>
            <div className="stat-label">Assessments</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.avgScore?.toFixed(1) || 'N/A'}</div>
            <div className="stat-label">Average Score</div>
          </div>
        </div>
      )}

      {stats?.scoreDistribution && (
        <div className="chart-container">
          <h3>Score Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.scoreDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {stats?.dailyAssessments && (
        <div className="chart-container">
          <h3>Daily Assessments (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.dailyAssessments}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="table-container">
        <h3 style={{ padding: '20px 20px 0' }}>Recent Assessments</h3>
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Score</th>
              <th>Accuracy</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {assessments.slice(0, 10).map((assessment) => (
              <tr key={assessment._id}>
                <td>{assessment.userId}</td>
                <td>{assessment.score}</td>
                <td>{assessment.kpis?.accuracy?.toFixed(2) || 'N/A'}</td>
                <td>{new Date(assessment.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;




