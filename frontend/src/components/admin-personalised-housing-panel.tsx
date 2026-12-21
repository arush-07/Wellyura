"use client";

import {
  CalendarDays,
  Mail,
  MapPin,
  Search,
} from "lucide-react";

import {
  useRouter,
} from "next/navigation";

import {
  useState,
} from "react";

import type {
  AdminPersonalisedHousingRequestRow,
} from "@/lib/admin-types";

import {
  setPersonalisedHousingRequestStatus,
} from "@/lib/supabase/admin-workflows";

type Props = {
  initialRequests:
    AdminPersonalisedHousingRequestRow[];
};

const statuses = [
  "pending",
  "contacted",
  "options_found",
  "closed",
  "unable_to_fulfil",
  "cancelled",
] as const;

function errorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error
  ) {
    return String(
      (error as {
        message: unknown;
      }).message,
    );
  }

  return "Could not update the request.";
}

function statusClass(status: string) {
  return status
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
}

function formatDate(value: string | null) {
  if (!value) {
    return "Flexible";
  }

  return new Date(
    `${value}T00:00:00`,
  ).toLocaleDateString();
}

function formatCreatedAt(value: string) {
  return new Date(value).toLocaleString();
}

function formatBudget(
  request: AdminPersonalisedHousingRequestRow,
) {
  if (request.budget_amount == null) {
    return "Budget flexible";
  }

  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency:
      request.budget_currency || "GBP",
    maximumFractionDigits: 0,
  }).format(request.budget_amount) +
    ` / ${request.budget_period}`;
}

function emailHref(
  request: AdminPersonalisedHousingRequestRow,
) {
  if (!request.user_email) {
    return "#";
  }

  const subject = encodeURIComponent(
    `Wellyura personalised accommodation request - ${request.preferred_location}`,
  );

  const body = encodeURIComponent(
    `Hi ${request.student_name},

Thank you for sharing your accommodation requirements with Wellyura.

We are reviewing your request for accommodation in ${request.preferred_location}.

Request reference: ${request.request_id.slice(0, 8).toUpperCase()}

Best,
Wellyura Accommodation Team`,
  );

  return `mailto:${request.user_email}?subject=${subject}&body=${body}`;
}

export function AdminPersonalisedHousingPanel({
  initialRequests,
}: Props) {
  const router = useRouter();

  const [requests, setRequests] =
    useState(initialRequests);

  const [workingId, setWorkingId] =
    useState<string | null>(null);

  const [message, setMessage] =
    useState("");

  async function updateStatus(
    requestId: string,
    status: string,
  ) {
    setWorkingId(requestId);
    setMessage("");

    try {
      await setPersonalisedHousingRequestStatus(
        requestId,
        status,
      );

      setRequests((current) =>
        current.map((request) =>
          request.request_id === requestId
            ? {
                ...request,
                status,
                updated_at:
                  new Date().toISOString(),
              }
            : request,
        ),
      );

      setMessage(
        "Personalised request status updated.",
      );

      router.refresh();
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setWorkingId(null);
    }
  }

  return (
    <section className="admin-live-panel">
      <div className="admin-live-panel-head">
        <div>
          <span className="eyebrow">
            Bespoke accommodation
          </span>

          <h2>
            Personalised accommodation requests
          </h2>

          <p>
            Review requests that could not be met by
            the current listings, then contact the
            student directly using their registered
            email address.
          </p>
        </div>

        <span className="admin-count-pill">
          <Search size={15} />
          {requests.length} requests
        </span>
      </div>

      {message && (
        <p className="form-message">
          {message}
        </p>
      )}

      {requests.length === 0 ? (
        <div className="workspace-empty">
          <Search size={24} />

          <h3>
            No personalised requests yet
          </h3>

          <p>
            New personalised accommodation searches
            will appear here.
          </p>
        </div>
      ) : (
        <div className="admin-housing-list">
          {requests.map((request) => (
            <article
              className="admin-housing-card"
              key={request.request_id}
            >
              <div className="admin-housing-heading">
                <div>
                  <span className="card-kicker">
                    Personalised search
                  </span>

                  <h3>
                    {request.preferred_location}
                  </h3>
                </div>

                <span
                  className={`admin-status-pill admin-status-${statusClass(
                    request.status,
                  )}`}
                >
                  {request.status.replaceAll(
                    "_",
                    " ",
                  )}
                </span>
              </div>

              <div className="admin-housing-student">
                <strong>
                  {request.student_name}
                </strong>

                {request.user_email && (
                  <a
                    href={emailHref(request)}
                  >
                    <Mail size={14} />
                    {request.user_email}
                  </a>
                )}
              </div>

              <div className="admin-housing-meta">
                <span>
                  <MapPin size={14} />
                  {request.preferred_location}
                </span>

                <span>
                  <CalendarDays size={14} />
                  Move in:{" "}
                  {formatDate(
                    request.move_in_date,
                  )}
                </span>

                <span>
                  {formatBudget(request)}
                </span>
              </div>

              <div className="admin-personalised-details">
                {request.university && (
                  <p>
                    <strong>University:</strong>{" "}
                    {request.university}
                  </p>
                )}

                {request.accommodation_type && (
                  <p>
                    <strong>
                      Accommodation type:
                    </strong>{" "}
                    {request.accommodation_type}
                  </p>
                )}

                {request.stay_length && (
                  <p>
                    <strong>Stay length:</strong>{" "}
                    {request.stay_length}
                  </p>
                )}

                {request.gender_preference && (
                  <p>
                    <strong>
                      Gender preference:
                    </strong>{" "}
                    {request.gender_preference}
                  </p>
                )}
              </div>

              <div className="admin-housing-message">
                <strong>
                  Student requirements
                </strong>

                <p>{request.requirements}</p>
              </div>

              <div className="admin-personalised-footer">
                <small>
                  Submitted{" "}
                  {formatCreatedAt(
                    request.created_at,
                  )}
                </small>

                <label>
                  <span>Status</span>

                  <select
                    value={request.status}
                    disabled={
                      workingId ===
                      request.request_id
                    }
                    onChange={(event) =>
                      void updateStatus(
                        request.request_id,
                        event.target.value,
                      )
                    }
                  >
                    {statuses.map((status) => (
                      <option
                        value={status}
                        key={status}
                      >
                        {status.replaceAll(
                          "_",
                          " ",
                        )}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
