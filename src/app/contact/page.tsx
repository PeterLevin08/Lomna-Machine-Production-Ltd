import type { Metadata } from "next";

import { site } from "@/lib/site";
import { PageHeader } from "@/components/site/page-header";
import { ContactSection } from "@/components/site/contact-section";

export const metadata: Metadata = {
  title: "Contact & Location",
  description: `Call Lomna Machine Products at ${site.phoneDisplay} or visit us at ${site.address.line1}, ${site.address.city}, ${site.address.province} ${site.address.postal}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Contact"
        eyebrow="Contact & Location"
        title="Let's talk about your project."
        intro="The fastest way to get a quote is to give the shop a call. We're happy to talk through drawings, materials, and timelines."
      />
      <ContactSection />
    </>
  );
}
