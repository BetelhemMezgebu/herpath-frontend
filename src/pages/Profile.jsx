import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, UserRound, Save, ArrowLeft } from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

const emptyProfile = {
  phone: "",
  gender: "",
  country: "Ethiopia",
  city: "",
  university: "",
  education_level: "",
  field_of_study: "",
  gpa: "",
  bio: "",
};

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(emptyProfile);
  const [hasProfile, setHasProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("herpath_token");

    if (!token) {
      navigate("/login");
      return;
    }

    const loadProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/student-profile`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 401) {
          localStorage.removeItem("herpath_token");
          navigate("/login");
          return;
        }

        if (response.status === 404) {
          setHasProfile(false);
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load your profile.");
        }

        const savedProfile = data.profile || data.data || data;

        if (savedProfile && savedProfile.id) {
          setProfile({
            ...emptyProfile,
            ...savedProfile,
            gpa: savedProfile.gpa ?? "",
          });
          setHasProfile(true);
        }
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const token = localStorage.getItem("herpath_token");

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/student-profile`, {
        method: hasProfile ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...profile,
          gpa: profile.gpa === "" ? null : Number(profile.gpa),
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("herpath_token");
        navigate("/login");
        return;
      }

      if (!response.ok) {
        const validationErrors = data.errors
          ? Object.values(data.errors).flat().join(" ")
          : data.message;

        throw new Error(validationErrors || "Could not save your profile.");
      }

      setHasProfile(true);
      setSuccess("Your profile has been saved successfully!");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading your profile...</div>;
  }

  return (
    <main className="profile-page">
      <header className="dashboard-header">
        <Link to="/dashboard" className="dashboard-brand">
          <GraduationCap size={30} />
          <span>HERPATH</span>
        </Link>

        <Link to="/dashboard" className="profile-back">
          <ArrowLeft size={17} />
          Dashboard
        </Link>
      </header>

      <section className="profile-content">
        <div className="profile-heading">
          <div className="profile-heading-icon">
            <UserRound size={30} />
          </div>
          <div>
            <p className="eyebrow">YOUR PERSONAL INFORMATION</p>
            <h1>Student Profile</h1>
            <p>
              Complete your information to receive better scholarship matches.
            </p>
          </div>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          {error && (
            <div className="profile-message error-message">{error}</div>
          )}
          {success && (
            <div className="profile-message success-message">{success}</div>
          )}

          <h2>Personal Information</h2>

          <div className="profile-form-grid">
            <div className="profile-field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="e.g. 0912345678"
              />
            </div>

            <div className="profile-field">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                value={profile.gender}
                onChange={handleChange}
              >
                <option value="">Select gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="profile-field">
              <label htmlFor="country">Country</label>
              <input
                id="country"
                name="country"
                value={profile.country}
                onChange={handleChange}
              />
            </div>

            <div className="profile-field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                value={profile.city}
                onChange={handleChange}
                placeholder="e.g. Hawassa"
              />
            </div>
          </div>

          <div className="profile-divider" />

          <h2>Academic Information</h2>

          <div className="profile-form-grid">
            <div className="profile-field">
              <label htmlFor="university">University / Institution</label>
              <input
                id="university"
                name="university"
                value={profile.university}
                onChange={handleChange}
                placeholder="Your university"
              />
            </div>

            <div className="profile-field">
              <label htmlFor="education_level">Education Level</label>
              <select
                id="education_level"
                name="education_level"
                value={profile.education_level}
                onChange={handleChange}
              >
                <option value="">Select education level</option>
                <option value="High School">High School</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="PhD">PhD</option>
              </select>
            </div>

            <div className="profile-field">
              <label htmlFor="field_of_study">Field of Study</label>
              <input
                id="field_of_study"
                name="field_of_study"
                value={profile.field_of_study}
                onChange={handleChange}
                placeholder="e.g. Computer Science"
              />
            </div>

            <div className="profile-field">
              <label htmlFor="gpa">GPA</label>
              <input
                id="gpa"
                name="gpa"
                type="number"
                min="0"
                max="4"
                step="0.01"
                value={profile.gpa}
                onChange={handleChange}
                placeholder="e.g. 3.50"
              />
            </div>
          </div>

          <div className="profile-field profile-bio">
            <label htmlFor="bio">About Me</label>
            <textarea
              id="bio"
              name="bio"
              rows="5"
              value={profile.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself, your interests, and your educational goals..."
            />
          </div>

          <button className="profile-save" type="submit" disabled={saving}>
            <Save size={18} />
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </section>
    </main>
  );
}
