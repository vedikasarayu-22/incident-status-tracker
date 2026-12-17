import { useState, useEffect, useCallback } from 'react';
import {
  fetchIncidents,
  createIncident,
  updateIncidentStatus,
  deleteIncident,
} from './services/api';
import './App.css';

const INITIAL_FORM = {
  title: '',
  serviceName: '',
  severity: 'Medium',
  description: '',
};

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [summary, setSummary] = useState({ total: 0, active: 0, critical: 0, resolved: 0 });
  const [filters, setFilters] = useState({ status: 'All', severity: 'All', search: '' });
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadIncidents = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchIncidents(filters);
      setIncidents(data.incidents);
      setSummary(data.summary);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to connect to the server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadIncidents();
  }, [loadIncidents]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.serviceName.trim() || !formData.description.trim()) {
      setError('Please fill in Title, Affected Service, and Description.');
      return;
    }
    try {
      setSubmitting(true);
      setError('');
      await createIncident(formData);
      setFormData(INITIAL_FORM);
      await loadIncidents();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create incident.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setError('');
      await updateIncidentStatus(id, newStatus);
      await loadIncidents();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this incident record?')) return;
    try {
      setError('');
      await deleteIncident(id);
      await loadIncidents();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete incident.');
    }
  };

  return (
    <div className="app-container">
      <header className="topbar">
        <div>
          <h1>Incident &amp; Service Status Tracker</h1>
          <p className="subtitle">Real-time operational outage logging and triage dashboard</p>
        </div>
        <span className="live-pill">System Monitor</span>
      </header>

      <section className="metrics-grid">
        <div className="metric-card">
          <span className="metric-label">Total Logged</span>
          <strong className="metric-value">{summary.total}</strong>
        </div>
        <div className="metric-card active">
          <span className="metric-label">Active Incidents</span>
          <strong className="metric-value">{summary.active}</strong>
        </div>
        <div className="metric-card critical">
          <span className="metric-label">Critical Unresolved</span>
          <strong className="metric-value">{summary.critical}</strong>
        </div>
        <div className="metric-card resolved">
          <span className="metric-label">Resolved</span>
          <strong className="metric-value">{summary.resolved}</strong>
        </div>
      </section>

      {error && <div className="error-banner">{error}</div>}

      <main className="main-grid">
        <section className="panel form-panel">
          <h2>Report New Incident</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Incident Title *
              <input
                type="text"
                placeholder="e.g., Payment API 504 Timeout"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                maxLength={120}
                required
              />
            </label>

            <label>
              Affected Service *
              <input
                type="text"
                placeholder="e.g., Checkout Service"
                value={formData.serviceName}
                onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                maxLength={80}
                required
              />
            </label>

            <label>
              Severity Level
              <select
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </label>

            <label>
              Description &amp; Impact *
              <textarea
                rows="4"
                placeholder="Describe symptoms, error codes, or affected regions..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                maxLength={1000}
                required
              />
            </label>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Logging Incident...' : 'Log Incident'}
            </button>
          </form>
        </section>

        <section className="panel feed-panel">
          <div className="feed-header">
            <h2>Incident Feed</h2>
            <div className="filters-bar">
              <input
                type="text"
                placeholder="Search title or service..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              >
                <option value="All">All Statuses</option>
                <option value="Investigating">Investigating</option>
                <option value="Identified">Identified</option>
                <option value="Resolved">Resolved</option>
              </select>
              <select
                value={filters.severity}
                onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
              >
                <option value="All">All Severities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          {loading ? (
            <p className="state-msg">Loading incidents...</p>
          ) : incidents.length === 0 ? (
            <p className="state-msg">No incidents match the current filters.</p>
          ) : (
            <div className="incident-list">
              {incidents.map((item) => (
                <article key={item._id} className={`incident-card severity-${item.severity.toLowerCase()}`}>
                  <div className="card-top">
                    <div>
                      <span className="service-tag">{item.serviceName}</span>
                      <h3>{item.title}</h3>
                    </div>
                    <span className={`badge badge-${item.severity.toLowerCase()}`}>
                      {item.severity}
                    </span>
                  </div>

                  <p className="card-desc">{item.description}</p>

                  <div className="card-footer">
                    <span className="timestamp">
                      Logged: {new Date(item.createdAt).toLocaleString()}
                    </span>
                    <div className="card-actions">
                      <select
                        aria-label="Update incident status"
                        className={`status-select status-${item.status.toLowerCase()}`}
                        value={item.status}
                        onChange={(e) => handleStatusChange(item._id, e.target.value)}
                      >
                        <option value="Investigating">Investigating</option>
                        <option value="Identified">Identified</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
