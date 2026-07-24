import { useEffect, useState } from "react";
import axios from "axios";
import "../css/AdminProfile.css";

const AdminProfile = () => {
    // Change this later to logged-in admin id


    const adminId = 1;

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = () => {
        setLoading(true);

        axios
            .get(`https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/user/profile/${adminId}`)
            .then((res) => {
                setProfile({
                    name: res.data.name,
                    email: res.data.email,
                    password: "",
                });
            })
            .catch((err) => {
                console.log(err);
            })
            .finally(() => setLoading(false));
    };

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        });
    };

    const updateProfile = (e) => {
        e.preventDefault();

        setSaving(true);

        axios
            .put(`http://localhost:9008/api/user/profile/${adminId}`, profile)
            .then(() => {
                alert("Profile Updated Successfully");
                loadProfile();
            })
            .catch((err) => {
                console.log(err);
                alert("Unable to update profile");
            })
            .finally(() => setSaving(false));
    };

    const initials = profile.name
        ? profile.name
            .trim()
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()
        : "";

    return (
        <div className="admin-profile-main">
            <div className="admin-profile-header">
                <h1>Admin Profile</h1>
                <p>Manage your account details</p>
            </div>

            <div className="admin-profile-card">
                <div className="profile-avatar">
                    {loading ? "" : initials || "?"}
                </div>

                {loading ? (
                    <div className="form-skeleton">
                        <div className="skeleton-line"></div>
                        <div className="skeleton-line"></div>
                        <div className="skeleton-line"></div>
                    </div>
                ) : (
                    <form onSubmit={updateProfile} className="admin-profile-form">
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                value={profile.password}
                                onChange={handleChange}
                                placeholder="Enter new password"
                            />
                        </div>

                        <div className="button-group">
                            <button
                                type="submit"
                                className="save-btn"
                                disabled={saving}
                            >
                                {saving ? "Updating..." : "Update Profile"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default AdminProfile;