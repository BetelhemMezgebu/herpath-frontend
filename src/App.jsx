import Recommendations from "./pages/Recommendations";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import {
  GraduationCap,
  Menu,
  ArrowRight,
  BookOpen,
  Users,
  Target,
  Heart,
} from "lucide-react";

import Scholarships from "./pages/Scholarships";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import MyApplications from "./pages/MyApplications";

import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <GraduationCap size={30} />
        <span>HERPATH</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="/#about">About</a>
        <Link to="/scholarships">Scholarships</Link>
        <a href="/#mentorship">Mentorship</a>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="login-btn">
          Login
        </Link>
        <Link to="/register" className="register-btn">
          Get Started <ArrowRight size={16} />
        </Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            EMPOWERING WOMEN THROUGH EDUCATION
          </span>

          <h1>
            Your Dreams.
            <br />
            Your Education.
            <br />
            <span>Your Path.</span>
          </h1>

          <p>
            HERPATH helps Ethiopian girls and women discover scholarships,
            access educational opportunities, and connect with mentors
            who inspire their future.
          </p>

          <div className="hero-buttons">
            <Link to="/scholarships" className="primary-btn">
              Explore Scholarships <ArrowRight size={18} />
            </Link>

            <Link to="/register" className="secondary-btn">
              Join HERPATH
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-card">
            <GraduationCap size={90} />
            <h2>Dream Big. Achieve More.</h2>
            <p>Your journey starts here.</p>
          </div>
        </div>
      </section>

      <section className="features-section" id="about">
        <div className="section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Opportunities That Open Doors</h2>
          <p>
            Everything you need to take the next step toward your future.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <BookOpen size={28} />
            </div>
            <h3>Scholarships</h3>
            <p>
              Discover educational funding opportunities that match
              your academic background and goals.
            </p>
            <Link to="/scholarships">
              Explore opportunities <ArrowRight size={16} />
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Users size={28} />
            </div>
            <h3>Mentorship</h3>
            <p>
              Connect with experienced women who can guide and support
              your educational and career journey.
            </p>
            <a href="#mentorship">
              Learn more <ArrowRight size={16} />
            </a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Target size={28} />
            </div>
            <h3>Personalized Matching</h3>
            <p>
              Find scholarship opportunities based on your education
              level, field of study, and academic performance.
            </p>
            <Link to="/register">
              Get started <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section" id="mentorship">
        <div>
          <span>YOUR FUTURE STARTS TODAY</span>
          <h2>Every Woman Deserves an Opportunity to Succeed.</h2>
          <p>
            Take the first step toward your dreams. Join a community
            that believes in your potential.
          </p>
          <Link to="/register" className="primary-btn">
            Create Your Account <ArrowRight size={18} />
          </Link>
        </div>

        <Heart size={100} />
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="logo">
        <GraduationCap size={25} />
        <span>HERPATH</span>
      </Link>

      <p>
        Empowering Ethiopian women through education and opportunity.
      </p>

      <span>© {new Date().getFullYear()} HERPATH. All rights reserved.</span>
    </footer>
  );
}

function AppLayout() {
  const location = useLocation();

  const isPrivatePage = [
    "/dashboard",
    "/profile",
    "/my-applications",
  ].includes(location.pathname);

  return (
    <>
      {!isPrivatePage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/my-applications"
          element={<MyApplications />}
        />
        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404</h1>
              <p>Page not found.</p>
              <Link to="/">Return Home</Link>
            </div>
          }
        />
        <Route path="/recommendations" element={<Recommendations />} />
      </Routes>

      {!isPrivatePage && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
