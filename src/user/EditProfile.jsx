import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/EditProfile.css";

export default function EditProfile() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axios
      .get(`https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/user/profile/${currentUser.userId}`)
      .then((res) => {
        setFormData({
          name: res.data.name,
          email: res.data.email
        });
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await axios.put(
        `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/user/profile/${currentUser.userId}`,
        formData
      );

      const updatedUser = {
        ...currentUser,
        name: formData.name,
        email: formData.email
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      alert("Profile Updated Successfully");

      navigate("/user/profile");
    } catch (err) {
      console.log(err);

      alert("Unable to update profile");
    } finally {
      setSaving(false);
    }
  };

  const initials = formData.name
    ? formData.name
        .trim()
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "";

  return (
    <div className="edit-profile-container">
      <div className="edit-profile-card">
        <div className="profile-avatar">
          {loading ? "" : initials || "?"}
        </div>

        <h2>Edit Profile</h2>
        <p className="subtitle">Update your account details</p>

        {loading ? (
          <div className="form-skeleton">
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="button-group">
              <button
                type="submit"
                className="save-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate("/user/profile")}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}