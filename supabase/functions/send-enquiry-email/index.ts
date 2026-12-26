import {
  withSupabase,
} from "npm:@supabase/server";

const ENQUIRY_TO_EMAIL =
  "connect@wellyura.com";

type ResendResult = {
  id?: string;
  message?: string;
  name?: string;
  error?: {
    message?: string;
  };
};

type PersonalisedHousingRequest = {
  id: string;
  user_id: string;
  preferred_location: string;
  university: string | null;
  budget_amount: number | null;
  budget_currency: string | null;
  budget_period: string | null;
  move_in_date: string | null;
  stay_length: string | null;
  accommodation_type: string | null;
  gender_preference: string | null;
  requirements: string | null;
  status: string;
  created_at: string;
};

function json(
  body: unknown,
  status = 200,
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function cleanString(
  value: unknown,
  maxLength: number,
) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    value,
  );
}

function resendError(
  result: ResendResult,
  status: number,
) {
  return (
    result.message ||
    result.error?.message ||
    result.name ||
    `Resend request failed with status ${status}`
  );
}

async function sendEmail(options: {
  apiKey: string;
  from: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  idempotencyKey: string;
}) {
  const response = await fetch(
    "https://api.resend.com/emails",
    {
      method: "POST",
      headers: {
        Authorization:
          `Bearer ${options.apiKey}`,
        "Content-Type":
          "application/json",
        "Idempotency-Key":
          options.idempotencyKey,
      },
      body: JSON.stringify({
        from: options.from,
        to: [ENQUIRY_TO_EMAIL],
        subject: options.subject,
        text: options.text,
        html: options.html,
        ...(options.replyTo
          ? {
              reply_to:
                options.replyTo,
            }
          : {}),
      }),
    },
  );

  const result =
    (await response
      .json()
      .catch(() => ({}))) as ResendResult;

  if (!response.ok) {
    throw new Error(
      resendError(
        result,
        response.status,
      ),
    );
  }

  return result;
}

function contactEmailHtml(values: {
  name: string;
  email: string;
  topic: string;
  message: string;
}) {
  return `
<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f3f7f5;font-family:Arial,sans-serif;color:#16352d;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;padding:28px;">
      <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#667d75;">
        Wellyura website enquiry
      </p>

      <h1 style="margin:0 0 24px;font-size:24px;">
        ${escapeHtml(values.topic)}
      </h1>

      <p>
        <strong>Name:</strong>
        ${escapeHtml(values.name)}
      </p>

      <p>
        <strong>Email:</strong>
        ${escapeHtml(values.email)}
      </p>

      <p>
        <strong>Topic:</strong>
        ${escapeHtml(values.topic)}
      </p>

      <div style="margin-top:24px;padding-top:20px;border-top:1px solid #e4ebe8;">
        <strong>Message</strong>
        <p style="line-height:1.7;white-space:pre-wrap;">${escapeHtml(values.message)}</p>
      </div>
    </div>
  </body>
</html>
`;
}

function housingEmailHtml(
  request: PersonalisedHousingRequest,
  email: string,
) {
  const budget =
    request.budget_amount
      ? `${request.budget_currency ?? ""} ${request.budget_amount}${
          request.budget_period
            ? ` / ${request.budget_period}`
            : ""
        }`
      : "Not provided";

  return `
<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f3f7f5;font-family:Arial,sans-serif;color:#16352d;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;padding:28px;">
      <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#667d75;">
        Personalised accommodation request
      </p>

      <h1 style="margin:0 0 24px;font-size:24px;">
        ${escapeHtml(request.preferred_location)}
      </h1>

      <p><strong>Request reference:</strong> ${escapeHtml(request.id)}</p>
      <p><strong>Registered email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Preferred location:</strong> ${escapeHtml(request.preferred_location)}</p>
      <p><strong>University:</strong> ${escapeHtml(request.university || "Not provided")}</p>
      <p><strong>Move-in date:</strong> ${escapeHtml(request.move_in_date || "Not provided")}</p>
      <p><strong>Budget:</strong> ${escapeHtml(budget)}</p>
      <p><strong>Stay length:</strong> ${escapeHtml(request.stay_length || "Not provided")}</p>
      <p><strong>Accommodation type:</strong> ${escapeHtml(request.accommodation_type || "Not provided")}</p>
      <p><strong>Gender preference:</strong> ${escapeHtml(request.gender_preference || "Not provided")}</p>

      <div style="margin-top:24px;padding-top:20px;border-top:1px solid #e4ebe8;">
        <strong>Requirements</strong>
        <p style="line-height:1.7;white-space:pre-wrap;">${escapeHtml(request.requirements || "No additional requirements")}</p>
      </div>
    </div>
  </body>
</html>
`;
}

async function consumeEmailLimit(
  client: {
    rpc: (
      name: string,
      args: {
        p_scope: string;
        p_identifier: string;
      },
    ) => PromiseLike<{
      data: unknown;
      error: unknown;
    }>;
  },
  scope: string,
  identifier: string,
): Promise<boolean> {
  const { data, error } = await client.rpc(
    "consume_enquiry_email_limit",
    {
      p_scope: scope,
      p_identifier: identifier,
    },
  );

  if (error) {
    console.error("Enquiry rate limiter failed:", error);
    throw new Error("Rate limiter unavailable.");
  }

  return data === true;
}

export default {
  fetch: withSupabase(
    {
      auth: ["user", "none"],
    },

    async (request, context) => {
      if (request.method !== "POST") {
        return json(
          {
            error:
              "Method not allowed",
          },
          405,
        );
      }

      const resendApiKey =
        Deno.env.get(
          "RESEND_API_KEY",
        );

      const fromEmail =
        Deno.env.get(
          "ALERT_FROM_EMAIL",
        );

      if (
        !resendApiKey ||
        !fromEmail
      ) {
        return json(
          {
            error:
              "Email configuration is missing.",
          },
          500,
        );
      }

      let body: Record<
        string,
        unknown
      >;

      try {
        const maxBodyBytes = 32 * 1024;

        const contentLength = Number(
          request.headers.get("content-length") ?? "0",
        );

        if (contentLength > maxBodyBytes) {
          return json(
            { error: "Request body is too large." },
            413,
          );
        }

        const reader = request.body?.getReader();

        if (!reader) {
          return json(
            { error: "Request body is required." },
            400,
          );
        }

        const decoder = new TextDecoder();
        let totalBytes = 0;
        let rawBody = "";

        while (true) {
          const { done, value } = await reader.read();

          if (done) break;

          totalBytes += value.byteLength;

          if (totalBytes > maxBodyBytes) {
            await reader.cancel().catch(() => undefined);

            return json(
              { error: "Request body is too large." },
              413,
            );
          }

          rawBody += decoder.decode(value, { stream: true });
        }

        rawBody += decoder.decode();

        const parsedBody = JSON.parse(rawBody);

        if (
          !parsedBody ||
          typeof parsedBody !== "object" ||
          Array.isArray(parsedBody)
        ) {
          return json(
            { error: "Invalid request body." },
            400,
          );
        }

        body = parsedBody;
      } catch {
        return json(
          {
            error:
              "Invalid request body.",
          },
          400,
        );
      }

      const kind =
        cleanString(
          body.kind,
          50,
        );

      if (kind === "contact") {
        // Honeypot field. Real visitors
        // should never fill this.
        const company =
          cleanString(
            body.company,
            200,
          );

        if (company) {
          return json({
            ok: true,
          });
        }

        const name =
          cleanString(
            body.name,
            120,
          );

        const email =
          cleanString(
            body.email,
            320,
          ).toLowerCase();

        const topic =
          cleanString(
            body.topic,
            160,
          );

        const message =
          cleanString(
            body.message,
            5000,
          );

        if (
          name.length < 2 ||
          !isEmail(email) ||
          topic.length < 2 ||
          message.length < 10
        ) {
          return json(
            {
              error:
                "Please complete all enquiry fields.",
            },
            400,
          );
        }

        // Server-side contact enquiry rate limiting.
        try {
          const emailHash = Array.from(
            new Uint8Array(
              await crypto.subtle.digest(
                "SHA-256",
                new TextEncoder().encode(email),
              ),
            ),
          )
            .map((byte) => byte.toString(16).padStart(2, "0"))
            .join("");

          const globalAllowed = await consumeEmailLimit(
            context.supabaseAdmin,
            "contact_global",
            "all",
          );

          const emailAllowed = globalAllowed &&
            await consumeEmailLimit(
              context.supabaseAdmin,
              "contact_email",
              emailHash,
            );

          if (!globalAllowed || !emailAllowed) {
            return json(
              {
                error: "Too many enquiries. Please try again later.",
              },
              429,
            );
          }
        } catch (error) {
          console.error("Contact rate limit check failed:", error);

          return json(
            {
              error: "Enquiry service temporarily unavailable.",
            },
            503,
          );
        }

        const submissionId =
          cleanString(
            body.submission_id,
            100,
          ) ||
          crypto.randomUUID();

        const subject =
          `Wellyura enquiry - ${topic}`;

        const text = [
          "New Wellyura website enquiry",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          `Topic: ${topic}`,
          "",
          "Message:",
          message,
        ].join("\n");

        try {
          const result =
            await sendEmail({
              apiKey:
                resendApiKey,
              from:
                fromEmail,
              replyTo:
                email,
              subject,
              text,
              html:
                contactEmailHtml({
                  name,
                  email,
                  topic,
                  message,
                }),
              idempotencyKey:
                `wellyura/contact/${submissionId}`,
            });

          return json({
            ok: true,
            email_id:
              result.id ?? null,
          });
        } catch (error) {
          console.error(
            "Contact enquiry email failed:",
            error,
          );

          return json(
            {
              error:
                "Unable to send enquiry right now.",
            },
            500,
          );
        }
      }

      if (
        kind ===
        "personalised_housing"
      ) {
        const claims =
          context.userClaims as
            | {
                id?: string;
                email?: string;
              }
            | null;

        const userId =
          typeof claims?.id ===
          "string"
            ? claims.id
            : "";

        if (!userId) {
          return json(
            {
              error:
                "Authentication required.",
            },
            401,
          );
        }

        const requestId =
          cleanString(
            body.request_id,
            100,
          );

        if (!requestId) {
          return json(
            {
              error:
                "Request reference is required.",
            },
            400,
          );
        }

        const {
          data,
          error,
        } =
          await context.supabaseAdmin
            .from(
              "personalised_housing_requests",
            )
            .select(
              "id,user_id,preferred_location,university,budget_amount,budget_currency,budget_period,move_in_date,stay_length,accommodation_type,gender_preference,requirements,status,created_at",
            )
            .eq(
              "id",
              requestId,
            )
            .maybeSingle();

        if (error || !data) {
          console.error(
            "Could not load personalised housing request:",
            error,
          );

          return json(
            {
              error:
                "Accommodation request not found.",
            },
            404,
          );
        }

        const housingRequest =
          data as PersonalisedHousingRequest;

        if (
          housingRequest.user_id !==
          userId
        ) {
          return json(
            {
              error:
                "You cannot send this request.",
            },
            403,
          );
        }

        // Check persistent notification delivery history.
        const {
          data: existingDelivery,
          error: deliveryLookupError,
        } = await context.supabaseAdmin
          .from("enquiry_email_deliveries")
          .select("resend_email_id")
          .eq("request_id", housingRequest.id)
          .maybeSingle();

        if (deliveryLookupError) {
          console.error(
            "Notification history lookup failed:",
            deliveryLookupError,
          );

          return json(
            { error: "Notification service temporarily unavailable." },
            503,
          );
        }

        if (existingDelivery) {
          return json({
            ok: true,
            already_sent: true,
            email_id: existingDelivery.resend_email_id,
          });
        }

        // Server-side personalised housing rate limiting.
        try {
          const housingAllowed = await consumeEmailLimit(
            context.supabaseAdmin,
            "housing_user",
            userId,
          );

          if (!housingAllowed) {
            return json(
              {
                error: "Too many notification requests. Please try again later.",
              },
              429,
            );
          }
        } catch (error) {
          console.error("Housing rate limit check failed:", error);

          return json(
            {
              error: "Notification service temporarily unavailable.",
            },
            503,
          );
        }

        let registeredEmail =
          typeof claims?.email ===
          "string"
            ? claims.email
            : "";

        if (!registeredEmail) {
          const {
            data: userData,
          } =
            await context
              .supabaseAdmin
              .auth.admin
              .getUserById(
                userId,
              );

          registeredEmail =
            userData.user
              ?.email ?? "";
        }

        const budget =
          housingRequest
            .budget_amount
            ? `${
                housingRequest
                  .budget_currency ??
                ""
              } ${
                housingRequest
                  .budget_amount
              }${
                housingRequest
                  .budget_period
                  ? ` / ${housingRequest.budget_period}`
                  : ""
              }`
            : "Not provided";

        const subject =
          `Personalised accommodation request - ${housingRequest.preferred_location}`;

        const text = [
          "New personalised accommodation request",
          "",
          `Request reference: ${housingRequest.id}`,
          `Registered email: ${registeredEmail || "Unavailable"}`,
          `Preferred location: ${housingRequest.preferred_location}`,
          `University: ${housingRequest.university || "Not provided"}`,
          `Move-in date: ${housingRequest.move_in_date || "Not provided"}`,
          `Budget: ${budget}`,
          `Stay length: ${housingRequest.stay_length || "Not provided"}`,
          `Accommodation type: ${housingRequest.accommodation_type || "Not provided"}`,
          `Gender preference: ${housingRequest.gender_preference || "Not provided"}`,
          "",
          "Requirements:",
          housingRequest.requirements ||
            "No additional requirements",
        ].join("\n");

        try {
          const result =
            await sendEmail({
              apiKey:
                resendApiKey,
              from:
                fromEmail,
              replyTo:
                registeredEmail ||
                undefined,
              subject,
              text,
              html:
                housingEmailHtml(
                  housingRequest,
                  registeredEmail ||
                    "Unavailable",
                ),
              idempotencyKey:
                `wellyura/personalised-housing/${housingRequest.id}`,
            });

          // Persist successful notification submission.
          if (!result.id) {
            throw new Error("Resend email ID is missing.");
          }

          const { error: deliveryRecordError } =
            await context.supabaseAdmin
              .from("enquiry_email_deliveries")
              .insert({
                request_id: housingRequest.id,
                resend_email_id: result.id,
              });

          if (
            deliveryRecordError &&
            deliveryRecordError.code !== "23505"
          ) {
            console.error(
              "Notification delivery record failed:",
              deliveryRecordError,
            );

            return json(
              {
                error: "Email accepted, but notification history could not be saved.",
              },
              503,
            );
          }

          return json({
            ok: true,
            email_id:
              result.id ?? null,
          });
        } catch (error) {
          console.error(
            "Personalised housing notification failed:",
            error,
          );

          return json(
            {
              error:
                "Request was saved, but the email notification could not be sent.",
            },
            500,
          );
        }
      }

      if (kind === "housing_inquiry") {
        const claims = context.userClaims as { id?: string; email?: string } | null;
        const userId = typeof claims?.id === "string" ? claims.id : "";
        if (!userId) return json({ error: "Authentication required." }, 401);

        const inquiryId = cleanString(body.request_id, 100);
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(inquiryId)) {
          return json({ error: "Valid enquiry reference is required." }, 400);
        }
        const admin = context.supabaseAdmin;
        const { data: inquiry, error: inquiryError } = await admin
          .from("housing_inquiries")
          .select("id,user_id,accommodation_id,room_type,check_in_date,check_out_date,message,created_at")
          .eq("id", inquiryId)
          .eq("user_id", userId)
          .maybeSingle();
        if (inquiryError) {
          console.error("Room enquiry lookup failed:", inquiryError);
          return json({ error: "Notification service temporarily unavailable." }, 503);
        }
        if (!inquiry) return json({ error: "Enquiry not found." }, 404);

        const { data: previous, error: lookupError } = await admin
          .from("housing_inquiry_email_deliveries")
          .select("resend_email_id")
          .eq("inquiry_id", inquiry.id)
          .maybeSingle();
        if (lookupError) {
          console.error("Room enquiry delivery lookup failed:", lookupError);
          return json({ error: "Notification service temporarily unavailable." }, 503);
        }
        if (previous) return json({ ok: true, already_sent: true, email_id: previous.resend_email_id });

        // Use the existing shared housing notification quota, not a new unrestricted scope.
        try {
          if (!(await consumeEmailLimit(admin, "housing_user", userId))) {
            return json({ error: "Too many notification requests. Please try again later." }, 429);
          }
        } catch (error) {
          console.error("Room enquiry rate limit failed:", error);
          return json({ error: "Notification service temporarily unavailable." }, 503);
        }

        const { data: accommodation, error: accommodationError } = await admin
          .from("accommodations")
          .select("name,slug")
          .eq("id", inquiry.accommodation_id)
          .maybeSingle();
        if (accommodationError || !accommodation) {
          console.error("Room enquiry accommodation lookup failed:", accommodationError);
          return json({ error: "Accommodation could not be loaded." }, 503);
        }
        let registeredEmail = typeof claims?.email === "string" ? claims.email : "";
        if (!registeredEmail) {
          const { data: userData, error: userError } = await admin.auth.admin.getUserById(userId);
          if (userError) {
            console.error("Room enquiry user lookup failed:", userError);
            return json({ error: "Notification service temporarily unavailable." }, 503);
          }
          registeredEmail = userData.user?.email ?? "";
        }
        const replyTo = isEmail(registeredEmail) ? registeredEmail : undefined;
        const subject = `New room enquiry - ${String(accommodation.name).replace(/[\r\n]+/g, " ").slice(0, 160)}`;
        const text = [
          "New accommodation availability request",
          "",
          `Enquiry reference: ${inquiry.id}`,
          `Registered email: ${replyTo || "Unavailable"}`,
          `Accommodation: ${accommodation.name}`,
          `Accommodation key: ${accommodation.slug}`,
          `Preferred room type: ${inquiry.room_type || "Not provided"}`,
          `Check-in: ${inquiry.check_in_date || "Not provided"}`,
          `Check-out: ${inquiry.check_out_date || "Not provided"}`,
          `Submitted: ${inquiry.created_at}`,
          "",
          "Student message:",
          inquiry.message || "Not provided",
        ].join("\n");
        try {
          const result = await sendEmail({
            apiKey: resendApiKey,
            from: fromEmail,
            replyTo,
            subject,
            text,
            html: `<div style="font-family:Arial,sans-serif;color:#11162b"><h2>New room enquiry</h2><pre style="white-space:pre-wrap;font:inherit">${escapeHtml(text)}</pre></div>`,
            idempotencyKey: `wellyura/housing-inquiry/${inquiry.id}`,
          });
          if (!result.id) throw new Error("Resend email ID is missing.");
          const { error: recordError } = await admin
            .from("housing_inquiry_email_deliveries")
            .insert({ inquiry_id: inquiry.id, resend_email_id: result.id });
          if (recordError && recordError.code !== "23505") {
            console.error("Room enquiry notification history write failed:", recordError);
            return json({ error: "Email accepted, but notification history could not be saved." }, 503);
          }
          return json({ ok: true, email_id: result.id });
        } catch (error) {
          console.error("Room enquiry notification failed:", error);
          return json({ error: "Enquiry saved, but email notification could not be sent." }, 500);
        }
      }

      return json({ error: "Unknown enquiry type.",
        },
        400,
      );
    },
  ),
};
