"use client";

import {
  FormEvent,
  useState,
} from "react";

import {
  notifyPersonalisedHousingRequest,
  submitPersonalisedHousingRequest,
} from "@/lib/supabase/accommodation-workflows";

type Props = {
  userEmail: string;
};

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

  return "We could not submit your request. Please try again.";
}

export function PersonalisedHousingRequestForm({
  userEmail,
}: Props) {
  const [submitting, setSubmitting] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [submittedId, setSubmittedId] =
    useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const formElement = event.currentTarget;

    setSubmitting(true);
    setMessage("");
    setSubmittedId("");

    const form =
      new FormData(formElement);

    try {
      const requestId =
        await submitPersonalisedHousingRequest({
          preferredLocation: String(
            form.get("preferredLocation") || "",
          ),
          university: String(
            form.get("university") || "",
          ),
          budgetAmount: String(
            form.get("budgetAmount") || "",
          ),
          budgetCurrency: String(
            form.get("budgetCurrency") || "GBP",
          ),
          budgetPeriod: String(
            form.get("budgetPeriod") || "month",
          ),
          moveInDate: String(
            form.get("moveInDate") || "",
          ),
          stayLength: String(
            form.get("stayLength") || "",
          ),
          accommodationType: String(
            form.get("accommodationType") || "",
          ),
          genderPreference: String(
            form.get("genderPreference") || "",
          ),
          requirements: String(
            form.get("requirements") || "",
          ),
          consentToContact:
            form.get("consentToContact") === "on",
        });

      try {
        await notifyPersonalisedHousingRequest(
          requestId,
        );
      } catch (notificationError) {
        console.error(
          "Personalised housing email notification failed:",
          notificationError,
        );
      }

      setSubmittedId(requestId);
      setMessage(
        "Your personalised accommodation request has been submitted. Our accommodation team can now review your requirements and contact you using your registered email address.",
      );

      formElement.reset();
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="personalised-housing-form"
      onSubmit={handleSubmit}
    >
      <div className="personalised-housing-form-head">
        <span className="eyebrow">
          Your requirements
        </span>

        <h2>Tell us what you are looking for.</h2>

        <p>
          Share the details that matter most. You do not
          need to know everything yet ? approximate
          preferences are fine.
        </p>
      </div>

      <div className="personalised-housing-form-grid">
        <label className="personalised-field-wide">
          <span>Preferred location *</span>
          <input
            name="preferredLocation"
            type="text"
            placeholder="e.g. London, SW18, near UCL"
            maxLength={200}
            required
          />
        </label>

        <label>
          <span>University</span>
          <input
            name="university"
            type="text"
            placeholder="e.g. UCL"
          />
        </label>

        <label>
          <span>Move-in date</span>
          <input
            name="moveInDate"
            type="date"
          />
        </label>

        <label>
          <span>Budget</span>
          <input
            name="budgetAmount"
            type="number"
            min="1"
            step="1"
            placeholder="900"
          />
        </label>

        <label>
          <span>Currency</span>
          <select
            name="budgetCurrency"
            defaultValue="GBP"
          >
            <option value="GBP">GBP (&pound;)</option>
            <option value="CAD">CAD (C$)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (&euro;)</option>
            <option value="AUD">AUD (A$)</option>
          </select>
        </label>

        <label>
          <span>Budget period</span>
          <select
            name="budgetPeriod"
            defaultValue="month"
          >
            <option value="month">
              Per month
            </option>
            <option value="week">
              Per week
            </option>
          </select>
        </label>

        <label>
          <span>Length of stay</span>
          <input
            name="stayLength"
            type="text"
            placeholder="e.g. 10 months"
          />
        </label>

        <label>
          <span>Accommodation type</span>
          <select
            name="accommodationType"
            defaultValue=""
          >
            <option value="">
              No preference
            </option>
            <option value="Homestay">
              Homestay
            </option>
            <option value="Shared Apartment">
              Shared apartment
            </option>
            <option value="Studio">
              Studio
            </option>
            <option value="Student Residence">
              Student residence
            </option>
            <option value="Private Room">
              Private room
            </option>
          </select>
        </label>

        <label>
          <span>Gender preference</span>
          <select
            name="genderPreference"
            defaultValue=""
          >
            <option value="">
              No preference
            </option>
            <option value="All students">
              All students
            </option>
            <option value="Girls only">
              Girls only
            </option>
            <option value="Boys only">
              Boys only
            </option>
          </select>
        </label>

        <label className="personalised-field-wide">
          <span>
            What are you looking for? *
          </span>

          <textarea
            name="requirements"
            rows={7}
            maxLength={3000}
            placeholder="Tell us about your preferred area, room, commute, amenities, budget flexibility, or anything else that would make a property suitable for you."
            required
          />
        </label>
      </div>

      <div className="personalised-contact-box">
        <strong>Registered email</strong>

        <span>
          {userEmail ||
            "Your Wellyura account email"}
        </span>

        <p>
          Wellyura will use this email only to
          communicate with you about this accommodation
          request unless you have separately agreed to
          other communications.
        </p>
      </div>

      <label className="personalised-consent">
        <input
          name="consentToContact"
          type="checkbox"
          required
        />

        <span>
          I consent to Wellyura contacting me using my
          registered email address about this
          personalised accommodation request.
        </span>
      </label>

      <button
        className="button button-dark"
        type="submit"
        disabled={submitting}
      >
        {submitting
          ? "Submitting..."
          : "Submit personalised request"}
      </button>

      {message && (
        <div
          className={
            submittedId
              ? "personalised-request-success"
              : "form-message"
          }
        >
          <p>{message}</p>

          {submittedId && (
            <small>
              Request reference:{" "}
              {submittedId.slice(0, 8).toUpperCase()}
            </small>
          )}
        </div>
      )}
    </form>
  );
}

