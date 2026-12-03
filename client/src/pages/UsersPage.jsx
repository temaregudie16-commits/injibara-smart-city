import { useEffect, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Plus,
  RefreshCw,
  Search,
  UserRound,
  UserRoundX,
  X,
} from "lucide-react";
import { api, getApiMessage } from "../api/client.js";
import { useAuth } from "../auth/useAuth.js";

const assignableRoles = [
  "CITY_MANAGER",
  "TRAFFIC_OFFICER",
  "WASTE_MANAGER",
  "ENVIRONMENT_OFFICER",
  "UTILITY_OFFICER",
  "CITIZEN",
];
const blankForm = { fullName: "", email: "", password: "", role: "CITIZEN" };

export default function UsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(blankForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    api
      .get("/users", {
        params: { page, limit: 10, search: debouncedSearch || undefined },
      })
      .then((response) => {
        if (!active) return;
        setUsers(response.data.data);
        setPagination(response.data.pagination);
        setError("");
      })
      .catch((requestError) => {
        if (!active) return;
        setError(getApiMessage(requestError, "Unable to load user accounts."));
        setUsers([]);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
        setRefreshing(false);
      });
    return () => {
      active = false;
    };
  }, [page, debouncedSearch, reloadVersion]);

  async function createUser(event) {
    event.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      await api.post("/users", form);
      setModalOpen(false);
      setForm(blankForm);
      setNotice("User account created.");
      setRefreshing(true);
      setReloadVersion((value) => value + 1);
    } catch (requestError) {
      setFormError(getApiMessage(requestError, "Could not create this user."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(account) {
    const nextActive = !account.isActive;
    const action = nextActive ? "activate" : "deactivate";
    if (
      !window.confirm(`Are you sure you want to ${action} ${account.fullName}?`)
    )
      return;
    try {
      await api.patch(`/users/${account.id}/active`, { active: nextActive });
      setNotice(`Account ${nextActive ? "activated" : "deactivated"}.`);
      setRefreshing(true);
      setReloadVersion((value) => value + 1);
    } catch (requestError) {
      setError(
        getApiMessage(requestError, `Could not ${action} this account.`),
      );
    }
  }

  const canWrite = user?.permissions?.includes("users:write");

  return (
    <div className="page-content-wrap">
      <div className="page-eyebrow">IDENTITY & ACCESS</div>
      <div className="page-heading-line">
        <div>
          <h1 className="page-title">User management</h1>
          <p className="page-subtitle">
            Manage municipal accounts and their system roles.
          </p>
        </div>
        <button
          className="button-primary"
          onClick={() => {
            setForm(blankForm);
            setFormError("");
            setModalOpen(true);
          }}
          disabled={!canWrite}
        >
          <Plus size={17} /> Add user
        </button>
      </div>
      {notice && (
        <div className="success-banner">
          <Check size={16} />
          {notice}
          <button aria-label="Dismiss" onClick={() => setNotice("")}>
            <X size={15} />
          </button>
        </div>
      )}
      {error && (
        <div className="inline-warning">
          <CircleAlert size={17} />
          <div>
            <strong>Could not load user records</strong>
            <span>{error}</span>
          </div>
          <button
            className="button-quiet"
            onClick={() => {
              setRefreshing(true);
              setReloadVersion((value) => value + 1);
            }}
          >
            <RefreshCw size={14} /> Retry
          </button>
        </div>
      )}
      <section className="table-panel">
        <div className="table-toolbar">
          <div>
            <h2>Accounts</h2>
            <p>
              {pagination.total} total user{pagination.total === 1 ? "" : "s"}
            </p>
          </div>
          <div className="table-actions">
            <label className="search-control">
              <Search size={16} />
              <input
                value={search}
                onChange={(event) => {
                  setLoading(true);
                  setSearch(event.target.value);
                }}
                placeholder="Search name or email"
              />
            </label>
            <button
              className="icon-action"
              onClick={() => {
                setRefreshing(true);
                setReloadVersion((value) => value + 1);
              }}
              disabled={refreshing}
              aria-label="Refresh users"
            >
              <RefreshCw size={16} className={refreshing ? "spin-icon" : ""} />
            </button>
          </div>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Created</th>
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="5">
                    <div className="table-state">
                      <span className="button-spinner" /> Loading user accounts…
                    </div>
                  </td>
                </tr>
              )}
              {!loading && !error && users.length === 0 && (
                <tr>
                  <td colSpan="5">
                    <div className="table-state">
                      <span className="empty-table-icon">
                        <UserRound size={20} />
                      </span>
                      <strong>
                        {debouncedSearch
                          ? "No matching users"
                          : "No user accounts yet"}
                      </strong>
                      <span>
                        {debouncedSearch
                          ? "Try another search term."
                          : "User accounts will appear here after they are created."}
                      </span>
                    </div>
                  </td>
                </tr>
              )}
              {!loading &&
                users.map((account) => (
                  <tr key={account.id}>
                    <td>
                      <div className="user-cell">
                        <span className="user-row-avatar">
                          {account.fullName
                            .split(/\s+/)
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")
                            .toUpperCase()}
                        </span>
                        <span>
                          <strong>{account.fullName}</strong>
                          <small>{account.email}</small>
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className="role-chip">
                        {account.role.replaceAll("_", " ")}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`account-status ${account.isActive ? "account-active" : "account-inactive"}`}
                      >
                        <i />
                        {account.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>{new Date(account.createdAt).toLocaleDateString()}</td>
                    <td>
                      {canWrite && account.id !== user.id && (
                        <button
                          className={`row-action ${account.isActive ? "row-action-danger" : ""}`}
                          onClick={() => toggleActive(account)}
                          title={
                            account.isActive
                              ? "Deactivate account"
                              : "Activate account"
                          }
                        >
                          {account.isActive ? (
                            <UserRoundX size={16} />
                          ) : (
                            <Check size={16} />
                          )}
                          <span>
                            {account.isActive ? "Deactivate" : "Activate"}
                          </span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <div className="table-pagination">
          <span>
            Page {pagination.page || page} of{" "}
            {Math.max(1, pagination.pages || 1)}
          </span>
          <div>
            <button
              className="icon-action"
              disabled={page <= 1 || loading}
              onClick={() => setPage((value) => value - 1)}
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              className="icon-action"
              disabled={page >= (pagination.pages || 1) || loading}
              onClick={() => setPage((value) => value + 1)}
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {modalOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModalOpen(false);
          }}
        >
          <section
            className="form-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-user-title"
          >
            <div className="modal-heading">
              <div>
                <span className="section-kicker">NEW ACCOUNT</span>
                <h2 id="create-user-title">Add a user</h2>
                <p>Create a city system account and assign its role.</p>
              </div>
              <button
                className="icon-action"
                onClick={() => setModalOpen(false)}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>
            <form className="record-form" onSubmit={createUser}>
              <label>
                Full name
                <input
                  required
                  maxLength={160}
                  value={form.fullName}
                  onChange={(event) =>
                    setForm({ ...form, fullName: event.target.value })
                  }
                />
              </label>
              <label>
                Email address
                <input
                  required
                  type="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                />
              </label>
              <label>
                Temporary password
                <input
                  required
                  type="password"
                  minLength={12}
                  maxLength={72}
                  value={form.password}
                  onChange={(event) =>
                    setForm({ ...form, password: event.target.value })
                  }
                />
                <small>
                  At least 12 characters. Share it securely and ask the user to
                  change it.
                </small>
              </label>
              <label>
                System role
                <select
                  value={form.role}
                  onChange={(event) =>
                    setForm({ ...form, role: event.target.value })
                  }
                >
                  {assignableRoles.map((role) => (
                    <option key={role} value={role}>
                      {role.replaceAll("_", " ")}
                    </option>
                  ))}
                </select>
              </label>
              {formError && (
                <div className="form-error" role="alert">
                  {formError}
                </div>
              )}
              <div className="modal-actions">
                <button
                  className="button-secondary"
                  type="button"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="button-primary"
                  type="submit"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="button-spinner" /> Creating…
                    </>
                  ) : (
                    "Create account"
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
