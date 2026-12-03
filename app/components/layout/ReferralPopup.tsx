"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ReferralModal from "../home/ReferralModal";

const DELAY_MS = 8000;
const SEEN_KEY = "nnc-referral-popup-seen";

// Opens the referral form once per browser session, after 8 seconds on a page.
export default function ReferralPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* storage unavailable: still show once per page load */
    }
    const timer = setTimeout(() => {
      // Don't stack on top of a form the visitor has already opened
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      setOpen(true);
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* ignore */ }
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, [pathname]);

  return <ReferralModal open={open} onClose={() => setOpen(false)} />;
}
