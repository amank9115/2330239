"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CampusNotification,
  NotificationResponse,
  normalizeType,
  sortByPriority,
} from "@/lib/notifications";

const VIEWED_KEY = "campus-notification-viewed";

type Mode = "all" | "priority";

type Props = {
  mode: Mode;
};

function loadViewed(): Set<string> {
  if (typeof window === "undefined") {
    return new Set();
  }

  try {
    return new Set(JSON.parse(localStorage.getItem(VIEWED_KEY) ?? "[]"));
  } catch {
    return new Set();
  }
}

function formatTime(timestamp: string) {
  const date = new Date(timestamp.replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return timestamp;
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function NotificationClient({ mode }: Props) {
  const [notifications, setNotifications] = useState<CampusNotification[]>([]);
  const [viewed, setViewed] = useState<Set<string>>(() => new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<"remote" | "fallback">("remote");
  const [page, setPage] = useState(1);
  const [type, setType] = useState("all");

  const limit = mode === "priority" ? 30 : 6;

  useEffect(() => {
    setViewed(loadViewed());
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      limit: String(limit),
      page: String(page),
    });

    if (type !== "all") {
      params.set("notification_type", type);
    }

    async function fetchNotifications() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/notifications?${params.toString()}`, {
          signal: controller.signal,
        });
        const data = (await response.json()) as NotificationResponse;

        setNotifications(data.notifications);
        setSource(data.source);
        setError(data.error ?? null);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Could not load notifications",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchNotifications();

    return () => controller.abort();
  }, [limit, page, type]);

  const visibleNotifications = useMemo(() => {
    if (mode === "priority") {
      return sortByPriority(
        notifications.filter((notification) => !viewed.has(notification.ID)),
      ).slice(0, 10);
    }

    return notifications;
  }, [mode, notifications, viewed]);

  function markViewed(id: string) {
    setViewed((current) => {
      const next = new Set(current);
      next.add(id);
      localStorage.setItem(VIEWED_KEY, JSON.stringify([...next]));
      return next;
    });
  }

  return (
    <section>
      <div className="toolbar">
        <div>
          <h2>{mode === "priority" ? "Priority inbox" : "All notifications"}</h2>
          <p>
            {mode === "priority"
              ? "Unread notifications ranked by importance and recency."
              : "Browse campus updates, filter by type, and mark items as viewed."}
          </p>
        </div>

        <div className="controlGroup">
          <label htmlFor="type-filter">Type</label>
          <select
            id="type-filter"
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              setPage(1);
            }}
          >
            <option value="all">All</option>
            <option value="placement">Placement</option>
            <option value="result">Result</option>
            <option value="event">Event</option>
          </select>
        </div>

        {mode === "all" ? (
          <div className="pager" aria-label="Pagination">
            <button
              className="pageButton"
              disabled={page === 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              Previous
            </button>
            <span>Page {page}</span>
            <button
              className="pageButton"
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
          </div>
        ) : null}
      </div>

      {error ? (
        <div className="stateBox error" role="status">
          Remote API unavailable. Showing {source} notifications. {error}
        </div>
      ) : null}

      {loading ? <div className="stateBox">Loading notifications...</div> : null}

      {!loading && visibleNotifications.length === 0 ? (
        <div className="stateBox">
          {mode === "priority"
            ? "No unread priority notifications."
            : "No notifications found."}
        </div>
      ) : null}

      <div className="notificationList">
        {visibleNotifications.map((notification, index) => {
          const notificationType = normalizeType(notification.Type);
          const isViewed = viewed.has(notification.ID);

          return (
            <button
              className={`notificationRow ${isViewed ? "viewed" : "unread"}`}
              key={notification.ID}
              onClick={() => markViewed(notification.ID)}
            >
              <div className="notificationMain">
                <div className="notificationTopline">
                  <span className={`badge ${notificationType}`}>
                    {notification.Type}
                  </span>
                  <span className="statusPill">
                    {isViewed ? "Viewed" : "New"}
                  </span>
                </div>
                <p className="message">{notification.Message}</p>
              </div>
              <div className="timestamp">
                {mode === "priority" ? (
                  <div className="rank">#{index + 1}</div>
                ) : null}
                {formatTime(notification.Timestamp)}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
