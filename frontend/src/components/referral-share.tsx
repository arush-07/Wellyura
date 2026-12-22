"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export function ReferralShare() {
  const [link, setLink] = useState("");
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadReferral() {
      const supabase = createClient();

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoggedIn(false);
        return;
      }

      setLoggedIn(true);

      const { data, error } = await supabase.rpc(
        "get_my_referral_code",
      );

      if (error || !data) {
        console.error("Could not load referral code:", error);
        return;
      }

      setLink(
        `${window.location.origin}/register?ref=${encodeURIComponent(String(data))}`,
      );
    }

    void loadReferral();
  }, []);

  async function copyLink() {
    await navigator.clipboard.writeText(link);
    setCopied(true);
  }

  if (loggedIn === false) {
    return (
      <p>
        <Link
          className="button button-dark"
          href="/login?next=/refer-and-earn"
        >
          Log in to get your referral link
        </Link>
      </p>
    );
  }

  if (!link) {
    return <p>Preparing your referral link...</p>;
  }

  const whatsapp =
    `https://wa.me/?text=${encodeURIComponent(
      `Find student accommodation abroad with Wellyura: ${link}`,
    )}`;

  return (
    <div>
      <p><strong>Your referral link</strong></p>
      <p>{link}</p>

      <p>
        <button
          className="button button-dark"
          type="button"
          onClick={copyLink}
        >
          {copied ? "Copied!" : "Copy link"}
        </button>{" "}
        <a
          className="button button-outline"
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
        >
          Share on WhatsApp
        </a>
      </p>
    </div>
  );
}
