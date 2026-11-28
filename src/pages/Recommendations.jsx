import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  GraduationCap,
  MapPin,
  CalendarDays,
  Sparkles,
  ExternalLink,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

export default function Recommendations() {
  const navigate = useNavigate();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("herpath_token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${API_URL}/scholarship-recommendations`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load recommendations.");
        }

        const result =
          data.recommendations?.data ?? data.recommendations ?? data.data ?? [];

        setScholarships(Array.isArray(result) ? result : []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) {
    return (
      <div className="recommendations-loading">
        Finding scholarships for you...
      </div>
    );
  }

  return (
    <main className="recommendations-page">
      <div className="recommendations-container">
        <Link to="/dashboard" className="recommendations-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="recommendations-heading">
          <div className="recommendations-heading-icon">
            <Sparkles size={30} />
          </div>

          <div>
            <span>PERSONALIZED FOR YOU</span>
            <h1>Recommended Scholarships</h1>
            <p>
              Discover opportunities that match your education, academic
              background, and goals.
            </p>
          </div>
        </div>

        {error && (
          <div className="recommendations-error">
            {error}
            {error.toLowerCase().includes("profile") && (
              <p>
                <Link to="/profile">Complete your student profile</Link> to
                receive scholarship recommendations.
              </p>
            )}
          </div>
        )}

        {!error && scholarships.length === 0 && (
          <div className="recommendations-empty">
            <Award size={48} />
            <h2>No matching scholarships yet</h2>
            <p>
              Complete your student profile or check back later for new
              opportunities.
            </p>
            <Link to="/profile">Update My Profile</Link>
          </div>
        )}

        {!error && scholarships.length > 0 && (
          <>
            <div className="recommendations-count">
              <strong>{scholarships.length}</strong>
              <span>scholarship opportunities matched your profile</span>
            </div>

            <div className="recommendations-grid">
              {scholarships.map((item) => {
                const scholarship = item.scholarship || item;

                return (
                  <article className="recommendation-card" key={scholarship.id}>
                    <div className="recommendation-card-top">
                      <div className="recommendation-icon">
                        <GraduationCap size={25} />
                      </div>

                      <span className="recommendation-match">
                        <Sparkles size={14} />
                        {item.match_score ?? item.score ?? "Matched"}
                        {(item.match_score ?? item.score) != null
                          ? "% Match"
                          : ""}
                      </span>
                    </div>

                    <span className="recommendation-provider">
                      {scholarship.provider || "Scholarship Provider"}
                    </span>

                    <h2>{scholarship.title}</h2>

                    <p className="recommendation-description">
                      {scholarship.description}
                    </p>

                    <div className="recommendation-details">
                      {scholarship.country && (
                        <span>
                          <MapPin size={15} />
                          {scholarship.country}
                        </span>
                      )}

                      {scholarship.education_level && (
                        <span>
                          <GraduationCap size={15} />
                          {scholarship.education_level}
                        </span>
                      )}

                      {scholarship.deadline && (
                        <span>
                          <CalendarDays size={15} />
                          Deadline: {scholarship.deadline}
                        </span>
                      )}
                    </div>

                    {scholarship.application_url && (
                      <a
                        href={scholarship.application_url}
                        target="_blank"
                        rel="noreferrer"
                        className="recommendation-apply"
                      >
                        Apply Now <ExternalLink size={16} />
                      </a>
                    )}

                    <Link
                      to={`/scholarships/${scholarship.id}`}
                      className="recommendation-view"
                    >
                      View Details
                    </Link>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
