import React, { useState, useEffect } from "react";
import api from "../services/api";

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [applications, setApplications] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [dashboard, appsResponse, contactsResponse] = await Promise.all([
        api.admin.getDashboard(),
        api.applications.getAll({ limit: 10 }),
        api.contacts.getAll({ limit: 10 }),
      ]);

      setDashboardData(dashboard.data);
      setApplications(appsResponse.data);
      setContacts(contactsResponse.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  const renderOverview = () => (
    <div className="dashboard-overview">
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{dashboardData.overview.totalUniversities}</h3>
          <p>Total Universities</p>
        </div>
        <div className="stat-card">
          <h3>{dashboardData.overview.activeApplications}</h3>
          <p>Active Applications</p>
        </div>
        <div className="stat-card">
          <h3>{dashboardData.overview.newContacts}</h3>
          <p>New Contacts</p>
        </div>
        <div className="stat-card">
          <h3>{dashboardData.overview.pendingApplications}</h3>
          <p>Pending Applications</p>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h4>Applications by Status</h4>
          <div className="chart">
            {dashboardData.charts.applicationsByStatus.map((item) => (
              <div key={item._id} className="chart-item">
                <span className="chart-label">{item._id}</span>
                <span className="chart-value">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h4>Contacts by Subject</h4>
          <div className="chart">
            {dashboardData.charts.contactsBySubject.map((item) => (
              <div key={item._id} className="chart-item">
                <span className="chart-label">{item._id}</span>
                <span className="chart-value">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderApplications = () => (
    <div className="applications-section">
      <div className="section-header">
        <h3>Recent Applications</h3>
        <button
          className="btn btn-primary"
          onClick={() => setActiveTab("applications")}
        >
          View All
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>University</th>
              <th>Program</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>
                  {app.personalInfo.firstName} {app.personalInfo.lastName}
                </td>
                <td>{app.applicationDetails.university?.name}</td>
                <td>{app.applicationDetails.program}</td>
                <td>
                  <span
                    className={`status-badge status-${app.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {app.status}
                  </span>
                </td>
                <td>{new Date(app.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContacts = () => (
    <div className="contacts-section">
      <div className="section-header">
        <h3>Recent Contacts</h3>
        <button
          className="btn btn-primary"
          onClick={() => setActiveTab("contacts")}
        >
          View All
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact._id}>
                <td>{contact.name}</td>
                <td>{contact.email}</td>
                <td>{contact.subject}</td>
                <td>
                  <span
                    className={`status-badge status-${contact.status.toLowerCase()}`}
                  >
                    {contact.status}
                  </span>
                </td>
                <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={`tab-btn ${
              activeTab === "applications" ? "active" : ""
            }`}
            onClick={() => setActiveTab("applications")}
          >
            Applications
          </button>
          <button
            className={`tab-btn ${activeTab === "contacts" ? "active" : ""}`}
            onClick={() => setActiveTab("contacts")}
          >
            Contacts
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        {activeTab === "overview" && (
          <>
            {renderOverview()}
            {renderApplications()}
            {renderContacts()}
          </>
        )}

        {activeTab === "applications" && (
          <div className="applications-tab">
            <h2>All Applications</h2>
            <div className="filters">
              <select>
                <option>All Statuses</option>
                <option>Submitted</option>
                <option>Under Review</option>
                <option>Accepted</option>
                <option>Rejected</option>
              </select>
              <input type="text" placeholder="Search applications..." />
            </div>
            {/* Full applications table would go here */}
          </div>
        )}

        {activeTab === "contacts" && (
          <div className="contacts-tab">
            <h2>All Contacts</h2>
            <div className="filters">
              <select>
                <option>All Statuses</option>
                <option>New</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
              <input type="text" placeholder="Search contacts..." />
            </div>
            {/* Full contacts table would go here */}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

