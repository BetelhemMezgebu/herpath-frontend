import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  GraduationCap,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

export default function MyApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("herpath_token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${API_URL}/my-applications`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load applications.");
        }

        const result =
          data.applications?.data ?? data.applications ?? data.data ?? data;

        setApplications(Array.isArray(result) ? result : []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [navigate]);

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return <CheckCircle size={17} />;
      case "rejected":
        return <XCircle size={17} />;
      case "under_review":
        return <Clock size={17} />;
      default:
        return <FileText size={17} />;
    }
  };

  const getStatusClass = (status) =>
    `application-status ${status?.toLowerCase() || "pending"}`;

  if (loading) {
    return (
      <div className="applications-loading">Loading your applications...</div>
    );
  }

  return (
    <main className="applications-page">
      <div className="applications-container">
        <Link to="/dashboard" className="applications-back">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="applications-heading">
          <div className="applications-icon">
            <GraduationCap size={30} />
          </div>
          <div>
            <h1>My Applications</h1>
            <p>Track and manage your scholarship applications.</p>
          </div>
        </div>

        <div className="applications-summary">
          <div>
            <span>Total Applications</span>
            <strong>{applications.length}</strong>
          </div>
          <div>
            <span>Under Review</span>
            <strong>
              {
                applications.filter((item) => item.status === "under_review")
                  .length
              }
            </strong>
          </div>
          <div>
            <span>Accepted</span>
            <strong>
              {applications.filter((item) => item.status === "accepted").length}
            </strong>
          </div>
        </div>

        {error && <div className="applications-error">{error}</div>}

        {!error && applications.length === 0 ? (
          <div className="applications-empty">
            <FileText size={45} />
            <h2>No applications yet</h2>
            <p>You haven't applied for any scholarships yet.</p>
            <Link to="/scholarships" className="applications-browse">
              Browse Scholarships
            </Link>
          </div>
        ) : (
          <div className="applications-list">
            {applications.map((application) => {
              const scholarship = application.scholarship || {};

              return (
                <article className="application-card" key={application.id}>
                  <div className="application-card-top">
                    <div className="application-card-icon">
                      <GraduationCap size={25} />
                    </div>

                    <span className={getStatusClass(application.status)}>
                      {getStatusIcon(application.status)}
                      {application.status?.replace("_", " ") || "Pending"}
                    </span>
                  </div>

                  <h2>{scholarship.title || "Scholarship Application"}</h2>

                  <p className="application-provider">
                    {scholarship.provider || "Scholarship Provider"}
                  </p>

                  <div className="application-details">
                    <span>
                      Applied:{" "}
                      {application.applied_at
                        ? new Date(application.applied_at).toLocaleDateString()
                        : "Date unavailable"}
                    </span>
                    <span>Application ID: #{application.id}</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
