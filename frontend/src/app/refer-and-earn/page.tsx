import { CatalogIllustration } from "@/components/catalog-illustration";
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
 <div className="wellyura-referral-hero"><div className="wellyura-referral-copy">
<span className="eyebrow">Refer & Earn</span>
      <h1 data-wellyura-wide-page="refer-and-earn">Good things are better shared.</h1>

      <p>
        Know someone looking for student accommodation abroad?
        Share Wellyura with them using your personal referral link.
      </p>

      <ReferralShare />
 </div><div className="wellyura-referral-visual"><CatalogIllustration kind="referral" /></div></div>
 <div className="wellyura-referral-steps" aria-label="Referral process">
   <div><span>01</span><h3>Share your link</h3><p>Invite a friend to Wellyura.</p></div>
   <div><span>02</span><h3>They book</h3><p>They complete a qualifying accommodation booking.</p></div>
   <div><span>03</span><h3>Become eligible</h3><p>Rewards are subject to verification and programme terms.</p></div>
 </div>
 <div className="wellyura-referral-details">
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
</div>
  );
}
