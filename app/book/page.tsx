import { permanentRedirect } from "next/navigation";

// Old /book address: booking now starts from the contact section (pay ₹199, then pick a time).
export default function BookPage() {
  // permanent (308), so search engines move any credit for /book to /contact
  permanentRedirect("/contact");
}
