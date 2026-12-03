import { useRef, useState } from "react";
import {
  BadgeCheck,
  Building2,
  Camera,
  CheckCircle2,
  CircleAlert,
  LockKeyhole,
  Mail,
  Pencil,
  Save,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { getApiMessage } from "../api/client.js";
import { useAuth } from "../auth/useAuth.js";

export default function ProfilePage() {
  const { user, updateProfile, updateAvatar } = useAuth();
  const fileInput = useRef(null);
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  if (!user)
    return (
      <div className="empty-page">
        <span className="empty-icon">
          <LockKeyhole size={24} />
        </span>
        <h1>Sign in to view your profile</h1>
      </div>
    );

  async function saveProfile(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const updated = await updateProfile(fullName.trim());
      setFullName(updated.fullName);
      setEditing(false);
      setMessage("Profile updated successfully.");
    } catch (requestError) {
      setError(getApiMessage(requestError, "Could not update your profile."));
    } finally {
      setSaving(false);
    }
  }

  async function uploadPhoto(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Choose a PNG, JPEG, or WebP image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Profile images must be 10 MB or smaller.");
      return;
    }
    setUploading(true);
    setError("");
    setMessage("");
    try {
      await updateAvatar(file);
      setMessage("Profile photo updated successfully.");
    } catch (requestError) {
      setError(
        getApiMessage(requestError, "Could not upload your profile photo."),
      );
    } finally {
      setUploading(false);
    }
  }

  const initials = user.fullName
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div className="page-content-wrap">
      <div className="page-eyebrow">ACCOUNT</div>
      <div className="page-heading-line">
        <div>
          <h1 className="page-title">My profile</h1>
          <p className="page-subtitle">
            Your identity and access within the Injibara city workspace.
          </p>
        </div>
        {!editing && (
          <button
            className="button-secondary"
            onClick={() => {
              setFullName(user.fullName);
              setEditing(true);
            }}
          >
            <Pencil size={15} /> Edit profile
          </button>
        )}
      </div>
      {message && (
        <div className="success-banner">
          <CheckCircle2 size={16} />
          {message}
          <button onClick={() => setMessage("")} aria-label="Dismiss">
            <X size={15} />
          </button>
        </div>
      )}
      {error && (
        <div className="inline-warning">
          <CircleAlert size={16} />
          <div>
            <strong>Profile update failed</strong>
            <span>{error}</span>
          </div>
        </div>
      )}
      <div className="profile-page-grid">
        <section className="profile-card-main">
          <div className="profile-cover">
            <span className="profile-cover-mark">
              <Building2 size={26} />
            </span>
          </div>
          <div className="profile-card-content">
            <div className="profile-avatar-row">
              <div className="profile-large-avatar">
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt={`${user.fullName} profile`} />
                ) : (
                  initials
                )}
              </div>
              <input
                ref={fileInput}
                className="visually-hidden"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={uploadPhoto}
              />
              <button
                type="button"
                className="avatar-upload-button"
                disabled={uploading}
                onClick={() => fileInput.current?.click()}
              >
                <Camera size={14} />
                {uploading ? "Uploading…" : "Change photo"}
              </button>
              <span className="avatar-upload-hint">
                PNG, JPG, WebP · max 10 MB
              </span>
            </div>
            <div className="profile-name-line">
              <div>
                <h2>{user.fullName}</h2>
                <p>{user.email}</p>
              </div>
              <span className="profile-verified">
                <BadgeCheck size={14} /> Active account
              </span>
            </div>
            {editing && (
              <form className="profile-edit-form" onSubmit={saveProfile}>
                <label htmlFor="profile-name">Display name</label>
                <input
                  id="profile-name"
                  required
                  minLength={2}
                  maxLength={160}
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
                <div>
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => {
                      setEditing(false);
                      setFullName(user.fullName);
                    }}
                  >
                    Cancel
                  </button>
                  <button className="button-primary" disabled={saving}>
                    {saving ? (
                      "Saving…"
                    ) : (
                      <>
                        <Save size={15} /> Save profile
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
            <div className="profile-divider" />
            <div className="profile-facts">
              <div>
                <span>
                  <Mail size={15} /> Email
                </span>
                <strong>{user.email}</strong>
              </div>
              <div>
                <span>
                  <ShieldCheck size={15} /> Assigned role
                </span>
                <strong>{user.role.replaceAll("_", " ")}</strong>
              </div>
              <div>
                <span>
                  <Building2 size={15} /> Organization
                </span>
                <strong>Injibara City Administration</strong>
              </div>
              <div>
                <span>
                  <UserRound size={15} /> User identifier
                </span>
                <strong className="profile-id">{user.id}</strong>
              </div>
            </div>
          </div>
        </section>
        <aside className="profile-access-card">
          <span className="profile-access-icon">
            <ShieldCheck size={21} />
          </span>
          <span className="section-kicker">ACCESS SUMMARY</span>
          <h3>Role-based access</h3>
          <p>
            Your permissions are assigned by the system administrator and
            enforced by the API.
          </p>
          <div className="permission-count">
            <strong>{user.permissions?.length || 0}</strong>
            <span>active permissions</span>
          </div>
          <div className="profile-access-note">
            <LockKeyhole size={14} /> Never share your sign-in credentials.
          </div>
        </aside>
      </div>
    </div>
  );
}
