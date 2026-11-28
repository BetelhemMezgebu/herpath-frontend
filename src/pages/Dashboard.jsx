import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  UserRound,
  BookOpen,
  FileText,
  LogOut,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("herpath_token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${API_URL}/profile`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile.");
        }

        setUser(data.user || data);
      })
      .catch(() => {
        localStorage.removeItem("herpath_token");
        navigate("/login");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleLogout = async () => {
    const token = localStorage.getItem("herpath_token");

    try {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } finally {
      localStorage.removeItem("herpath_token");
      navigate("/login");
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading your dashboard...</div>;
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/" className="dashboard-brand">
          <GraduationCap size={30} />
          <span>HERPATH</span>
        </Link>

        <button className="dashboard-logout" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-welcome">
          <div>
            <p className="dashboard-label">STUDENT DASHBOARD</p>

            <h1>Welcome, {user?.name || "Student"}!</h1>

            <p>
              Your education journey continues here. Discover opportunities and
              take your next step.
            </p>
          </div>

          <div className="dashboard-welcome-icon">
            <GraduationCap size={65} />
          </div>
        </div>

        <h2 className="dashboard-section-title">Your Opportunities</h2>

        <div className="dashboard-cards">
          <Link to="/scholarships" className="dashboard-card">
            <div className="dashboard-card-icon">
              <BookOpen size={25} />
            </div>

            <h3>Explore Scholarships</h3>

            <p>Discover scholarships that support your education.</p>

            <span>
              Explore now <ArrowRight size={17} />
            </span>
          </Link>

          <Link to="/recommendations" className="dashboard-card">
            <div className="dashboard-card-icon">
              <Sparkles size={25} />
            </div>

            <h3>Recommended Scholarships</h3>

            <p>
              Find scholarship opportunities matched to your academic profile.
            </p>

            <span>
              View recommendations <ArrowRight size={17} />
            </span>
          </Link>

          <Link to="/profile" className="dashboard-card">
            <div className="dashboard-card-icon">
              <UserRound size={25} />
            </div>

            <h3>My Profile</h3>

            <p>Complete your student profile and academic information.</p>

            <span>
              View profile <ArrowRight size={17} />
            </span>
          </Link>

          <Link to="/my-applications" className="dashboard-card">
            <div className="dashboard-card-icon">
              <FileText size={25} />
            </div>

            <h3>My Applications</h3>

            <p>Keep track of your scholarship applications.</p>

            <span>
              View applications <ArrowRight size={17} />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
