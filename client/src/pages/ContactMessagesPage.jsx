import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Inbox,
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  UserRound,
  X,
} from "lucide-react";

import { api, getApiMessage } from "../api/client.js";
import "../styles/contact-messages-page.css";

const PAGE_SIZE = 10;

const STATUS_OPTIONS = [
  { value: "NEW", label: "New" },
  { value: "IN_PROGRESS", label: "In progress" },
  { value: "RESOLVED", label: "Resolved" },
];

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-ET", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function StatusBadge({ status }) {
  const labels = {
    NEW: "New",
    IN_PROGRESS: "In progress",
    RESOLVED: "Resolved",
  };

  return (
    <span className={`contact-status status-${status?.toLowerCase()}`}>
      <span className="status-dot" />
      {labels[status] || status || "Unknown"}
    </span>
  );
}

function StatCard({ title, value, icon: Icon, tone }) {
  return (
    <article className={`contact-stat-card stat-${tone}`}>
      <div className="contact-stat-icon">
        <Icon size={21} />
      </div>

      <div>
        <span>{title}</span>
        <strong>{value ?? 0}</strong>
      </div>
    </article>
  );
}

export default function ContactMessagesPage() {
  const [statistics, setStatistics] = useState({
    total: 0,
    new: 0,
    inProgress: 0,
    resolved: 0,
  });

  const [messages, setMessages] = useState([]);
  const [total, setTotal] = useState(0);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(0);

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");

  const loadInbox = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [messagesResponse, statisticsResponse] = await Promise.all([
        api.get("/contact", {
          params: {
            search,
            status: statusFilter,
            limit: PAGE_SIZE,
            offset: page * PAGE_SIZE,
          },
        }),
        api.get("/contact/statistics"),
      ]);

      const result = messagesResponse.data?.data;
      const stats = statisticsResponse.data?.data;

      setMessages(result?.items || []);
      setTotal(result?.total || 0);

      setStatistics({
        total: stats?.total || 0,
        new: stats?.new || 0,
        inProgress: stats?.inProgress || 0,
        resolved: stats?.resolved || 0,
      });
    } catch (requestError) {
      setError(
        getApiMessage(
          requestError,
          "Unable to load contact messages. Please try again.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, page]);

  useEffect(() => {
    loadInbox();
  }, [loadInbox]);

  async function openMessage(id) {
    setSelectedMessage(null);
    setDetailLoading(true);
    setActionError("");
    setSuccess("");

    try {
      const response = await api.get(`/contact/${id}`);
      setSelectedMessage(response.data?.data || null);
    } catch (requestError) {
      setActionError(
        getApiMessage(requestError, "Unable to open this message."),
      );
    } finally {
      setDetailLoading(false);
    }
  }

  async function updateMessageStatus(nextStatus) {
    if (!selectedMessage || updating) return;

    setUpdating(true);
    setActionError("");
    setSuccess("");

    try {
      const response = await api.patch(
        `/contact/${selectedMessage.id}/status`,
        { status: nextStatus },
      );

      const updatedMessage = response.data?.data;

      if (updatedMessage) {
        setSelectedMessage(updatedMessage);
      }

      setSuccess("Message status updated successfully.");
      await loadInbox();
    } catch (requestError) {
      setActionError(
        getApiMessage(requestError, "Unable to update message status."),
      );
    } finally {
      setUpdating(false);
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    setPage(0);
    setSearch(searchInput.trim());
  }

  function handleStatusFilter(value) {
    setStatusFilter(value);
    setPage(0);
  }

  function closeDetails() {
    setSelectedMessage(null);
    setActionError("");
    setSuccess("");
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const firstItem = total === 0 ? 0 : page * PAGE_SIZE + 1;
  const lastItem = Math.min((page + 1) * PAGE_SIZE, total);

  return (
    <main className="contact-messages-page">
      <header className="contact-page-header">
        <div>
          <div className="contact-page-eyebrow">
            <MessageSquare size={14} />
            CITIZEN COMMUNICATION
          </div>

          <h1>Contact Messages</h1>

          <p>
            Review and manage messages submitted by residents through the
            public website.
          </p>
        </div>

        <button
          type="button"
          className="contact-refresh-button"
          onClick={loadInbox}
          disabled={loading}
        >
          <RefreshCw
            size={16}
            className={loading ? "contact-spin" : ""}
          />
          Refresh
        </button>
      </header>

      <section className="contact-stat-grid" aria-label="Message statistics">
        <StatCard
          title="Total messages"
          value={statistics.total}
          icon={Inbox}
          tone="blue"
        />

        <StatCard
          title="New messages"
          value={statistics.new}
          icon={Mail}
          tone="amber"
        />

        <StatCard
          title="In progress"
          value={statistics.inProgress}
          icon={Clock3}
          tone="violet"
        />

        <StatCard
          title="Resolved"
          value={statistics.resolved}
          icon={CheckCircle2}
          tone="green"
        />
      </section>

      {error && (
        <div className="contact-alert contact-alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button type="button" onClick={loadInbox}>
            Retry
          </button>
        </div>
      )}

      <section className="contact-inbox-panel">
        <div className="contact-inbox-heading">
          <div>
            <h2>Citizen inbox</h2>
            <p>Search, review, and track incoming messages.</p>
          </div>

          <span className="contact-total-label">
            {total} {total === 1 ? "message" : "messages"}
          </span>
        </div>

        <div className="contact-toolbar">
          <form className="contact-search-form" onSubmit={handleSearch}>
            <Search size={18} />

            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, email, subject or message..."
              aria-label="Search contact messages"
            />

            <button type="submit">Search</button>
          </form>

          <select
            className="contact-filter-select"
            value={statusFilter}
            onChange={(event) => handleStatusFilter(event.target.value)}
            aria-label="Filter messages by status"
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="contact-loading">
            <span className="contact-loader" />
            <p>Loading citizen messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="contact-empty">
            <div className="contact-empty-icon">
              <Inbox size={28} />
            </div>

            <h3>No messages found</h3>

            <p>
              {search || statusFilter
                ? "Try changing your search or status filter."
                : "New citizen messages will appear here when submitted."}
            </p>

            {(search || statusFilter) && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setSearch("");
                  setStatusFilter("");
                  setPage(0);
                }}
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="contact-table-wrap">
              <table className="contact-message-table">
                <thead>
                  <tr>
                    <th>Citizen</th>
                    <th>Subject</th>
                    <th>Received</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {messages.map((message) => (
                    <tr key={message.id}>
                      <td>
                        <div className="contact-citizen-cell">
                          <span className="contact-citizen-avatar">
                            {message.name?.charAt(0)?.toUpperCase() || "C"}
                          </span>

                          <span>
                            <strong>{message.name}</strong>
                            <small>{message.email}</small>
                          </span>
                        </div>
                      </td>

                      <td>
                        <span className="contact-subject">
                          {message.subject}
                        </span>
                      </td>

                      <td className="contact-date-cell">
                        {formatDate(message.createdAt)}
                      </td>

                      <td>
                        <StatusBadge status={message.status} />
                      </td>

                      <td>
                        <button
                          type="button"
                          className="contact-view-button"
                          onClick={() => openMessage(message.id)}
                        >
                          View message
                          <ArrowRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="contact-pagination">
              <span>
                Showing {firstItem}–{lastItem} of {total}
              </span>

              <div>
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.max(0, current - 1))}
                  disabled={page === 0}
                  aria-label="Previous page"
                >
                  <ArrowLeft size={16} />
                </button>

                <strong>
                  {page + 1} / {totalPages}
                </strong>

                <button
                  type="button"
                  onClick={() =>
                    setPage((current) =>
                      Math.min(totalPages - 1, current + 1),
                    )
                  }
                  disabled={page + 1 >= totalPages}
                  aria-label="Next page"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {(selectedMessage || detailLoading) && (
        <div
          className="contact-detail-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDetails();
          }}
        >
          <section
            className="contact-detail-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-detail-title"
          >
            <header className="contact-detail-header">
              <div>
                <span className="contact-detail-eyebrow">
                  CITIZEN MESSAGE
                </span>
                <h2 id="contact-detail-title">Message details</h2>
              </div>

              <button
                type="button"
                className="contact-detail-close"
                onClick={closeDetails}
                aria-label="Close message details"
              >
                <X size={20} />
              </button>
            </header>

            {detailLoading ? (
              <div className="contact-loading">
                <span className="contact-loader" />
                <p>Loading message details...</p>
              </div>
            ) : selectedMessage ? (
              <div className="contact-detail-content">
                <div className="contact-detail-status-row">
                  <span>Current status</span>
                  <StatusBadge status={selectedMessage.status} />
                </div>

                <div className="contact-detail-person">
                  <span className="contact-detail-avatar">
                    <UserRound size={23} />
                  </span>

                  <div>
                    <strong>{selectedMessage.name}</strong>
                    <a href={`mailto:${selectedMessage.email}`}>
                      {selectedMessage.email}
                    </a>
                  </div>
                </div>

                <div className="contact-detail-field">
                  <span>Subject</span>
                  <strong>{selectedMessage.subject}</strong>
                </div>

                <div className="contact-detail-field">
                  <span>Received</span>
                  <strong>{formatDate(selectedMessage.createdAt)}</strong>
                </div>

                <div className="contact-detail-message">
                  <span>Message</span>
                  <p>{selectedMessage.message}</p>
                </div>

                {actionError && (
                  <div className="contact-alert contact-alert-error" role="alert">
                    <AlertCircle size={17} />
                    {actionError}
                  </div>
                )}

                {success && (
                  <div className="contact-alert contact-alert-success" role="status">
                    <CheckCircle2 size={17} />
                    {success}
                  </div>
                )}

                <div className="contact-status-editor">
                  <label htmlFor="contact-status-select">
                    Update message status
                  </label>

                  <select
                    id="contact-status-select"
                    value={selectedMessage.status}
                    onChange={(event) =>
                      updateMessageStatus(event.target.value)
                    }
                    disabled={updating}
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  {updating && (
                    <small>Updating message status...</small>
                  )}
                </div>

                <a
                  className="contact-reply-link"
                  href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                    `Re: ${selectedMessage.subject}`,
                  )}`}
                >
                  <Mail size={17} />
                  Reply by email
                </a>
              </div>
            ) : (
              <div className="contact-empty">
                <p>Unable to display this message.</p>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
