import { useState, useEffect } from "react";
import { User, Mail, Phone, Save, Lock, Eye, EyeOff, AlertCircle, CheckCircle, Edit2, X, BadgeInfo, ArrowLeft } from "lucide-react";
import api from "../services/api";

export default function SponsorProfile() {
    const [profile, setProfile] = useState({
        id: "",
        full_name: "",
        email: "",
        mobile_number: "",
        role: "",
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    // Change password state
    const [showChangePassword, setShowChangePassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [passwordError, setPasswordError] = useState("");
    const [passwordSuccess, setPasswordSuccess] = useState("");

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get("/auth/me");
            console.log("res profile", res.data)
            setProfile({
                id: res.data.id || "",
                full_name: res.data.full_name || "",
                email: res.data.email || "",
                mobile_number: res.data.mobile_number || "",
                role: res.data.role || "",
            });
        } catch (err) {
            setError("Failed to load profile");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!profile.full_name || !profile.email) {
            setError("Name and email are required");
            return;
        }

        setSaving(true);
        try {
            const res = await api.put("/auth/profile", {
                full_name: profile.full_name,
                email: profile.email,
                mobile_number: profile.mobile_number,
            });

            localStorage.setItem("user", JSON.stringify(res.data));

            setProfile({
                id: res.data.id || "",
                full_name: res.data.full_name || "",
                email: res.data.email || "",
                mobile_number: res.data.mobile_number || "",
                role: res.data.role || "",
            });

            setSuccess("Profile updated successfully");
            setIsEditing(false);
            setTimeout(() => setSuccess(""), 3000);
        } catch (err) {
            setError(err.response?.data?.detail || "Failed to update profile");
        } finally {
            setSaving(false);
        }
    };

    const handleCancelEdit = () => {
        fetchProfile();
        setIsEditing(false);
        setError("");
    };

    const handleCancelPassword = () => {
        setShowChangePassword(false);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setPasswordError("");
        setPasswordSuccess("");
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPasswordError("");
        setPasswordSuccess("");

        if (!currentPassword || !newPassword || !confirmPassword) {
            setPasswordError("All password fields are required");
            return;
        }

        if (newPassword.length < 8) {
            setPasswordError("New password must be at least 8 characters");
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordError("New passwords do not match");
            return;
        }

        setPasswordLoading(true);
        try {
            await api.post("/auth/change-password", {
                current_password: currentPassword,
                new_password: newPassword,
                confirm_password: confirmPassword,
            });

            setPasswordSuccess("Password changed successfully. Please login again.");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

            setTimeout(() => {
                localStorage.removeItem("user");
                localStorage.removeItem("token");
                localStorage.removeItem("refresh_token");
                window.location.href = "/login";
            }, 2000);
        } catch (err) {
            setPasswordError(err.response?.data?.detail || "Failed to change password");
        } finally {
            setPasswordLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D55A0A]"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-6 px-4">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#D35219]">My Profile</h1>
                <p className="text-gray-500 mt-1">Manage your account information and security</p>
                <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-[#D35219] to-[#F59E0B]" />
            </div>

            {/* Success/Error Messages */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-3.5 rounded-xl text-sm mb-5 flex items-center gap-2.5 shadow-sm">
                    <AlertCircle size={18} className="shrink-0 text-red-500" />
                    <span>{error}</span>
                </div>
            )}
            {success && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-5 py-3.5 rounded-xl text-sm mb-5 flex items-center gap-2.5 shadow-sm">
                    <CheckCircle size={18} className="shrink-0 text-emerald-500" />
                    <span>{success}</span>
                </div>
            )}

            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
                {/* Banner */}
                <div className="bg-gradient-to-r from-[#D35219] via-[#C14A15] to-[#A03D12] px-8 py-10 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />
                    <div className="relative z-10 flex items-center gap-6">
                        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center ring-4 ring-white/30">
                            <User size={40} className="text-white" />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold">{profile.full_name || "User"}</h2>
                            <p className="text-white/80 text-sm capitalize mt-0.5">{profile.role?.toLowerCase()}</p>
                            {profile.id && (
                                <p className="text-white/60 text-xs mt-1.5 flex items-center gap-1.5">
                                    <BadgeInfo size={13} />
                                    ID: <span className="font-mono">{profile.id.slice(0, 8)}...{profile.id.slice(-4)}</span>
                                </p>
                            )}
                        </div>
                        {!isEditing && (
                            <button
                                type="button"
                                onClick={() => setIsEditing(true)}
                                className="px-5 py-2.5 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold rounded-xl flex items-center gap-2 transition-all border border-white/30 backdrop-blur-sm"
                            >
                                <Edit2 size={15} />
                                Edit Profile
                            </button>
                        )}
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSaveProfile} className="p-8 space-y-6">
                    {/* Sponsor ID */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Sponsor ID</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <BadgeInfo size={18} />
                            </span>
                            <input
                                type="text"
                                value={profile.id || "N/A"}
                                disabled
                                className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm text-gray-500 bg-gray-50 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <User size={18} />
                            </span>
                            <input
                                type="text"
                                value={profile.full_name}
                                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                                disabled={!isEditing}
                                className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/30 focus:border-[#D55A0A] disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed transition-all"
                                placeholder="Enter your full name"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <Mail size={18} />
                            </span>
                            <input
                                type="email"
                                value={profile.email}
                                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                disabled={!isEditing}
                                className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/30 focus:border-[#D55A0A] disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed transition-all"
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>

                    {/* Mobile Number */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mobile Number</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <Phone size={18} />
                            </span>
                            <input
                                type="tel"
                                value={profile.mobile_number}
                                disabled
                                className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm text-gray-500 bg-gray-50 cursor-not-allowed"
                            />
                        </div>
                        <p className="text-xs text-gray-400 mt-1.5 ml-1">Phone number cannot be changed</p>
                    </div>

                    {/* Action Buttons */}
                    {isEditing && (
                        <div className="flex gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 h-12 bg-gradient-to-r from-[#D55A0A] to-[#B84A07] text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 hover:from-[#B84A07] hover:to-[#A03D12] transition-all duration-200 shadow-md shadow-orange-200/50 disabled:opacity-50"
                            >
                                {saving ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Saving...
                                    </span>
                                ) : (
                                    <>
                                        <Save size={16} />
                                        Save Changes
                                    </>
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                disabled={saving}
                                className="px-8 h-12 bg-white text-gray-600 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all disabled:opacity-50"
                            >
                                <X size={16} />
                                Cancel
                            </button>
                        </div>
                    )}
                </form>
            </div>

            {/* Change Password Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                    type="button"
                    onClick={() => {
                        if (showChangePassword) {
                            handleCancelPassword();
                        } else {
                            setShowChangePassword(true);
                        }
                    }}
                    className="w-full px-8 py-5 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors border-none cursor-pointer group"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-[#FDF2E9] flex items-center justify-center group-hover:bg-white transition-colors">
                            <Lock size={20} className="text-[#D55A0A]" />
                        </div>
                        <div className="text-left">
                            <span className="font-semibold text-gray-800 text-base">Change Password</span>
                            <p className="text-xs text-gray-400 mt-0.5">Update your account password</p>
                        </div>
                    </div>
                    <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${showChangePassword ? "rotate-180" : ""}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>

                {showChangePassword && (
                    <form onSubmit={handleChangePassword} className="p-8 space-y-5 border-t border-gray-100">
                        {passwordError && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                                <AlertCircle size={16} className="shrink-0 text-red-500" />
                                <span>{passwordError}</span>
                            </div>
                        )}
                        {passwordSuccess && (
                            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                                <CheckCircle size={16} className="shrink-0 text-emerald-500" />
                                <span>{passwordSuccess}</span>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Password</label>
                            <div className="relative">
                                <input
                                    type={showCurrent ? "text" : "password"}
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-12 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/30 focus:border-[#D55A0A] transition-all"
                                    placeholder="Enter current password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowCurrent(!showCurrent)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">New Password</label>
                            <div className="relative">
                                <input
                                    type={showNew ? "text" : "password"}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-12 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/30 focus:border-[#D55A0A] transition-all"
                                    placeholder="Enter new password (min 8 characters)"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowNew(!showNew)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm New Password</label>
                            <div className="relative">
                                <input
                                    type={showConfirm ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-12 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/30 focus:border-[#D55A0A] transition-all"
                                    placeholder="Confirm new password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirm(!showConfirm)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={passwordLoading}
                                className="flex-1 h-12 bg-gradient-to-r from-[#D55A0A] to-[#B84A07] text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 hover:from-[#B84A07] hover:to-[#A03D12] transition-all duration-200 shadow-md shadow-orange-200/50 disabled:opacity-50"
                            >
                                {passwordLoading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Changing Password...
                                    </span>
                                ) : (
                                    <>
                                        <Lock size={16} />
                                        Change Password
                                    </>
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancelPassword}
                                disabled={passwordLoading}
                                className="px-8 h-12 bg-white text-gray-600 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all disabled:opacity-50"
                            >
                                <ArrowLeft size={16} />
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}