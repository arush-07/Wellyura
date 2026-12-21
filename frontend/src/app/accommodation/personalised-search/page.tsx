import type {
  Metadata,
} from "next";

import Link from "next/link";

import {
  ArrowLeft,
  Mail,
  Search,
  Sparkles,
} from "lucide-react";

import {
  PersonalisedHousingRequestForm,
} from "@/components/personalised-housing-request-form";

import {
  requireWorkspaceUser,
} from "@/lib/supabase/require-workspace-user";

export const metadata: Metadata = {
  title: "Personalised Student Accommodation Search",
  description:
    "Tell Wellyura what student accommodation you are looking for and let our accommodation team explore suitable options.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function PersonalisedSearchPage() {
  const { user } =
    await requireWorkspaceUser(
      "/accommodation/personalised-search",
    );

  return (
    <>
      <section className="page-hero personalised-search-hero">
        <div className="shell">
          <div>
            <span className="eyebrow">
              Personalised accommodation search
            </span>

            <h1>
              Can&apos;t find the
              <br />
              <em>right stay?</em>
            </h1>
          </div>

          <p>
            Tell us what you need. Our accommodation
            team can review your requirements, explore
            suitable options and contact you directly.
          </p>
        </div>
      </section>

      <section className="section shell personalised-search-layout">
        <aside className="personalised-search-intro">
          <Link
            href="/accommodation"
            className="personalised-search-back"
          >
            <ArrowLeft size={16} />
            Back to accommodation
          </Link>

          <div className="personalised-search-point">
            <Search size={20} />

            <div>
              <strong>
                Your catalogue is not the limit
              </strong>

              <p>
                If the right property is not currently
                listed, tell us what would work for you.
              </p>
            </div>
          </div>

          <div className="personalised-search-point">
            <Sparkles size={20} />

            <div>
              <strong>
                Built around your requirements
              </strong>

              <p>
                Location, budget, university, move-in
                date and personal preferences all help
                us understand the request.
              </p>
            </div>
          </div>

          <div className="personalised-search-point">
            <Mail size={20} />

            <div>
              <strong>
                A personal response
              </strong>

              <p>
                If we can help, our accommodation team
                can continue the conversation through
                your registered Wellyura email.
              </p>
            </div>
          </div>

          <p className="personalised-search-note">
            Submitting a request does not guarantee that
            Wellyura will be able to source a matching
            property. We will communicate honestly if a
            suitable option cannot be found.
          </p>
        </aside>

        <PersonalisedHousingRequestForm
          userEmail={user.email ?? ""}
        />
      </section>
    </>
  );
}
