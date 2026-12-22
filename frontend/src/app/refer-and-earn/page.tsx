import type { Metadata } from "next";
import { ReferralShare } from "@/components/referral-share";

export const metadata: Metadata = {
  title: "Refer & Earn",
  description:
    "Refer friends to Wellyura and become eligible for rewards when they successfully book qualifying accommodation.",
  alternates: { canonical: "/refer-and-earn" },
};

export default function ReferAndEarnPage() {
  return (
    <div className="prose-shell">
      <span className="eyebrow">Refer & Earn</span>
      <h1>Good things are better shared.</h1>

      <p>
        Know someone looking for student accommodation abroad?
        Share Wellyura with them using your personal referral link.
      </p>

      <ReferralShare />

      <h2>How it works</h2>
      <p>
        Share your referral link. If your friend joins Wellyura and
        completes a qualifying accommodation booking, you may become
        eligible for a referral reward.
      </p>

      <h2>Simple and transparent</h2>
      <p>
        Rewards are subject to booking verification and Wellyura's
        referral programme terms. Reward amounts will be confirmed
        before any payout becomes eligible.
      </p>
    </div>
  );
}
