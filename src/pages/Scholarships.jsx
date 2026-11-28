import { useEffect, useState } from "react";
import {
  Search,
  GraduationCap,
  CalendarDays,
  MapPin,
  ArrowRight,
  X,
  ExternalLink,
  Send,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

function Scholarships() {
  const [scholarships, setScholarships] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [motivation, setMotivation] = useState("");
  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [applicationError, setApplicationError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchScholarships() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/scholarships?search=${encodeURIComponent(search)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Unable to load scholarships. Please try again.");
        }

        const result = await response.json();
        const records =
          result.scholarships?.data ?? result.scholarships ?? result.data ?? [];

        setScholarships(Array.isArray(records) ? records : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchScholarships();
    return () => controller.abort();
  }, [search]);

  const openDetails = (scholarship) => {
    setSelected(scholarship);
    setMotivation("");
    setApplicationMessage("");
    setApplicationError("");
  };

  const closeDetails = () => {
    setSelected(null);
    setMotivation("");
    setApplicationMessage("");
    setApplicationError("");
  };

  const handleApply = async (event) => {
    event.preventDefault();

    const token = localStorage.getItem("herpath_token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    if (!selected) return;

    try {
      setApplying(true);
      setApplicationMessage("");
      setApplicationError("");

      const response = await fetch(
        `${API_URL}/scholarships/${selected.id}/apply`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            motivation_letter: motivation,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit your application.");
      }

      setApplicationMessage(
        data.message || "Your application was submitted successfully!",
      );
      setMotivation("");
    } catch (err) {
      setApplicationError(err.message || "Something went wrong.");
    } finally {
      setApplying(false);
    }
  };

  return (
    <main className="scholarships-page">
      <section className="scholarships-hero">
        <span className="eyebrow">YOUR FUTURE STARTS HERE</span>
        <h1>
          Discover Your <span>Opportunity</span>
        </h1>
        <p>
          Explore scholarships and educational opportunities designed to help
          you achieve your dreams.
        </p>

        <div className="scholarship-search">
          <Search size={21} />
          <input
            type="text"
            placeholder="Search scholarships, providers..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </section>

      <section className="scholarship-results">
        <div className="results-heading">
          <div>
            <span className="eyebrow">EXPLORE OPPORTUNITIES</span>
            <h2>Available Scholarships</h2>
          </div>
          <span className="results-count">
            {scholarships.length} scholarships
          </span>
        </div>

        {loading && (
          <div className="scholarship-message">Loading scholarships...</div>
        )}

        {error && (
          <div className="scholarship-message error-message">{error}</div>
        )}

        {!loading && !error && scholarships.length === 0 && (
          <div className="scholarship-message">
            <GraduationCap size={40} />
            <h3>No scholarships found</h3>
            <p>Try another search term.</p>
          </div>
        )}

        {!loading && !error && scholarships.length > 0 && (
          <div className="scholarship-grid">
            {scholarships.map((scholarship) => (
              <article className="scholarship-card" key={scholarship.id}>
                <div className="scholarship-card-top">
                  <div className="scholarship-icon">
                    <GraduationCap size={26} />
                  </div>
                  <span className={`status ${scholarship.status}`}>
                    {scholarship.status}
                  </span>
                </div>

                <span className="scholarship-provider">
                  {scholarship.provider}
                </span>

                <h3>{scholarship.title}</h3>

                <p className="scholarship-description">
                  {scholarship.description}
                </p>

                <div className="scholarship-details">
                  {scholarship.country && (
                    <span>
                      <MapPin size={15} /> {scholarship.country}
                    </span>
                  )}
                  {scholarship.deadline && (
                    <span>
                      <CalendarDays size={15} />
                      Deadline: {scholarship.deadline}
                    </span>
                  )}
                </div>

                <div className="scholarship-card-bottom">
                  <span>{scholarship.education_level || "All levels"}</span>
                  <button
                    type="button"
                    onClick={() => openDetails(scholarship)}
                  >
                    View Details <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {selected && (
        <div className="scholarship-modal-overlay" onClick={closeDetails}>
          <section
            className="scholarship-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="scholarship-modal-close"
              onClick={closeDetails}
              aria-label="Close details"
            >
              <X size={22} />
            </button>

            <div className="scholarship-modal-icon">
              <GraduationCap size={32} />
            </div>

            <span className="scholarship-provider">{selected.provider}</span>

            <h2>{selected.title}</h2>

            <span className={`status ${selected.status}`}>
              {selected.status}
            </span>

            <p className="scholarship-modal-description">
              {selected.description}
            </p>

            <div className="scholarship-modal-info">
              <p>
                <strong>Country:</strong> {selected.country || "Not specified"}
              </p>
              <p>
                <strong>Education level:</strong>{" "}
                {selected.education_level || "All levels"}
              </p>
              <p>
                <strong>Field of study:</strong>{" "}
                {selected.field_of_study || "All fields"}
              </p>
              <p>
                <strong>Minimum GPA:</strong>{" "}
                {selected.minimum_gpa ?? "Not specified"}
              </p>
              <p>
                <strong>Deadline:</strong>{" "}
                {selected.deadline || "Not specified"}
              </p>
            </div>

            {selected.application_url && (
              <a
                className="scholarship-external-link"
                href={selected.application_url}
                target="_blank"
                rel="noreferrer"
              >
                Official application link <ExternalLink size={16} />
              </a>
            )}

            {applicationMessage && (
              <p className="scholarship-application-success">
                {applicationMessage}
              </p>
            )}

            {applicationError && (
              <p className="scholarship-application-error">
                {applicationError}
              </p>
            )}

            {selected.status === "open" && !applicationMessage && (
              <form className="scholarship-apply-form" onSubmit={handleApply}>
                <label htmlFor="motivation">
                  Why are you applying? (Optional)
                </label>

                <textarea
                  id="motivation"
                  rows="4"
                  value={motivation}
                  onChange={(event) => setMotivation(event.target.value)}
                  placeholder="Write a short motivation letter..."
                />

                <button type="submit" disabled={applying}>
                  <Send size={17} />
                  {applying ? "Submitting..." : "Apply Now"}
                </button>
              </form>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

export default Scholarships;
