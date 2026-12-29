import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";

const policies = {
  shipping: {
    title: "Shipping",
    sections: [
      ["Delivery estimates", "Send the product code and your delivery PIN code on WhatsApp to ask whether delivery is available. Request the dispatch date and estimated arrival date before paying."],
      ["Charges and tracking", "Ask for the delivery charge and final total in writing. For a dispatch update, reply in the same conversation with your order reference."],
    ],
  },
  returns: {
    title: "Returns & exchanges",
    sections: [
      ["Before you order", "Ask whether the item can be returned or exchanged, how long you have to request a return, who pays for shipping and how refunds are handled. Confirm these details before paying."],
      ["If something is wrong", "Contact us with your order reference, a description of the issue and photos of any damage or incorrect item. Keep the packaging and ask for return instructions before shipping anything back."],
    ],
  },
  privacy: {
    title: "Privacy",
    sections: [
      ["Enquiries", "The contact form prepares a WhatsApp link containing your name, phone number, optional email and message. Opening it shares those details with WhatsApp and may leave the link in your browser history. Tap Send to share the message with our team. Never include passwords, card details or verification codes."],
      ["Browsing", "The catalogue uses the page URL for search and category filters. Our hosting provider may process technical request details such as your IP address. WhatsApp and Instagram apply their own privacy policies when you visit them."],
      ["Your information", "We use messages to respond to questions and arrange orders. Contact us to ask about information you have shared or request a correction or deletion."],
    ],
  },
};

type Props = { params: Promise<{ policy: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(policies).map(policy => ({ policy }));
}
function getPolicy(key: string) {
  if (!Object.hasOwn(policies, key)) notFound();
  return policies[key as keyof typeof policies];
}
export async function generateMetadata({ params }: Props) {
  const { policy } = await params;
  const { title, sections } = getPolicy(policy);
  return { title, description: sections[0][1], alternates: { canonical: "/" + policy }, openGraph: { title, url: "/" + policy } };
}
export default async function PolicyPage({ params }: Props) {
  const { title, sections } = getPolicy((await params).policy);
  return (
    <article className="section-space mx-auto max-w-3xl px-6">
      <p className="eyebrow text-[var(--accent)]">{siteConfig.live ? "Customer care" : "Preview · Draft for review"}</p>
      <h1 className="heading-page mt-4">{title}</h1>
      {sections.map(([heading, body]) => (
        <section key={heading} className="mt-9 border-t border-[var(--border)] pt-6">
          <h2 className="font-editorial text-2xl">{heading}</h2>
          <p className="mt-3 leading-7">{body}</p>
        </section>
      ))}
      <Link className="mt-10 inline-block underline underline-offset-4" href="/contact">Contact Babi’s Fashion</Link>
    </article>
  );
}
