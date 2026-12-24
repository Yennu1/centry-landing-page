import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

// TEMPORARY: the same page with the floating menu, for comparing the two.
// Delete this route once a menu is chosen, before the rebrand ships.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function FloatingMenuPreview() {
  return <LandingPage menu="floating" />;
}
