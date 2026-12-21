"use client";

import {
  FormEvent,
  useState,
} from "react";

import {
  createClient,
} from "@/lib/supabase/client";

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

  return "We could not send your enquiry. Please try again.";
}

export function ContactForm() {
  const [status, setStatus] =
    useState("");

  const [submitting, setSubmitting] =
    useState(false);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const formElement =
      event.currentTarget;

    const form =
      new FormData(formElement);

    setSubmitting(true);
    setStatus("");

    try {
      const supabase =
        createClient();

      const {
        data,
        error,
      } =
        await supabase.functions.invoke(
          "send-enquiry-email",
          {
            body: {
              kind: "contact",
              submission_id:
                crypto.randomUUID(),
              name: String(
                form.get("name") || "",
              ),
              email: String(
                form.get("email") || "",
              ),
              topic: String(
                form.get("topic") || "",
              ),
              message: String(
                form.get("message") || "",
              ),
              company: String(
                form.get("company") || "",
              ),
            },
          },
        );

      if (error) {
        throw error;
      }

      if (data?.error) {
        throw new Error(
          String(data.error),
        );
      }

      setStatus(
        "Thanks - your enquiry has been sent to Wellyura.",
      );

      formElement.reset();
    } catch (error) {
      console.error(
        "Could not send contact enquiry:",
        error,
      );

      setStatus(
        errorMessage(error),
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
    >
      <input
        name="company"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-10000px",
        }}
      />

      <label>
        <span>Name</span>

        <input
          name="name"
          type="text"
          placeholder="Your name"
          required
        />
      </label>

      <label>
        <span>Email</span>

        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          required
        />
      </label>

      <label>
        <span>
          What can we help with?
        </span>

        <select
          name="topic"
          defaultValue="General enquiry"
        >
          <option>
            General enquiry
          </option>

          <option>
            Student support
          </option>

          <option>
            Data correction
          </option>

          <option>
            University partnership
          </option>

          <option>
            Accommodation enquiry
          </option>

          <option>
            Collaboration
          </option>
        </select>
      </label>

      <label>
        <span>Message</span>

        <textarea
          name="message"
          placeholder="Tell us a little about your request"
          rows={6}
          required
        />
      </label>

      <button
        className="button button-dark"
        type="submit"
        disabled={submitting}
      >
        {submitting
          ? "Sending..."
          : "Send enquiry"}
      </button>

      {status && (
        <p className="form-message">
          {status}
        </p>
      )}
    </form>
  );
}
