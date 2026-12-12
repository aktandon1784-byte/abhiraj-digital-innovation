import Link from "next/link";
import { AdiLegalLayout, B, Email, H3, OL, P, UL, type AdiSection } from "@/components/adi-smart-sales/AdiLegalLayout";
import { ADI_APP, ADI_PAGES, adiPageMetadata } from "@/lib/adiSmartSales";

export const metadata = adiPageMetadata(
  ADI_PAGES.deletion.href,
  "User Data Deletion Instructions",
  "How to request deletion of your data from ADI Smart Sales AI by Abhiraj Digital Innovation: what to send, how we verify your identity, what is deleted and what may be kept.",
);

const SUBJECT = `${ADI_APP.name}: Data deletion request`;
const link = "text-blue-400 hover:text-blue-300";

const sections: AdiSection[] = [
  {
    id: "who",
    title: "1. Who can request deletion",
    children: <>
      <UL items={[
        <><B>Business users</B> who connected a Facebook Page, Instagram account, WhatsApp Business account or ad account to {ADI_APP.name}.</>,
        <><B>Customers</B> who messaged, or were messaged by, a business that uses {ADI_APP.name} on Messenger, Instagram or WhatsApp.</>,
        <><B>Someone acting for you</B>, such as a nominee or authorised representative, with proof of authority.</>,
      ]} />
    </>,
  },
  {
    id: "remove-access",
    title: "2. Business users: remove access first (optional)",
    children: <>
      <P>You can stop {ADI_APP.name} from receiving new data at any time by removing it in your Facebook settings under <B>Settings &amp; privacy → Settings → Business Integrations</B>, or in Meta Business Settings, or by disconnecting your accounts inside the Service. Removing access stops new data but does <B>not</B> by itself delete data already stored. To delete stored data, send a request as described below.</P>
    </>,
  },
  {
    id: "how-to-request",
    title: "3. How to send a deletion request",
    children: <>
      <P>Email <Email subject={SUBJECT} /> with the subject line <B>&ldquo;{SUBJECT}&rdquo;</B> and include:</P>
      <OL items={[
        "Your full name and how we can reply to you.",
        "Whether you are a business user, a customer of a business, or acting for someone else.",
        "Business users: your business name, the account email you use for the Service, and the Facebook Page, Instagram account, WhatsApp Business number or ad account involved.",
        "Customers: the name of the business you chatted with, the platform (Messenger, Instagram or WhatsApp), the name or username shown on that platform or the WhatsApp number you used, and approximate dates of the conversation.",
        "What you want deleted: all your data, or specific conversations or details.",
      ]} />
      <P>Do <B>not</B> send passwords, one-time codes, access tokens, bank details or copies of identity documents by email.</P>
    </>,
  },
  {
    id: "verification",
    title: "4. How we verify your identity",
    children: <>
      <P>To protect you, we only delete data after we are reasonably satisfied the request comes from the person the data relates to, or someone authorised to act for them. We will ask for the minimum needed, for example:</P>
      <UL items={[
        "Business users: replying from the email address registered with the Service, or confirming a code we send to it.",
        "Customers: sending a short message we specify from the same Messenger, Instagram or WhatsApp account used in the conversation, so we can match it.",
        "Representatives: written authorisation from the person, or other proof of authority, through a channel we confirm with you.",
      ]} />
      <P>We will only contact you from <Email /> and will never ask for your password. If we cannot verify a request, we will tell you why and what else we need.</P>
    </>,
  },
  {
    id: "process",
    title: "5. What happens next",
    children: <>
      <OL items={[
        <>We acknowledge your request within {ADI_APP.acknowledgeWithin} and give you a reference number.</>,
        "We verify your identity as described above.",
        "If you are a customer of a business, we tell that business about your request, because it controls its conversations with you, and we act on it with that business as the law requires.",
        "We delete or permanently anonymise the data covered by your request from the Service's active systems, and data held by our service providers on our behalf.",
        "We email you to confirm completion, or explain any data we must keep and why.",
      ]} />
      <P>Timeframe: we complete eligible, verified requests within <B>{ADI_APP.completeDeletionWithin}</B> of verification, subject to applicable law and the retention exceptions below. If a request is complex or involves a business we must coordinate with, we will tell you before the deadline.</P>
    </>,
  },
  {
    id: "what-is-deleted",
    title: "6. What is deleted",
    children: <>
      <P>Depending on your request and role, deletion covers data held by {ADI_APP.name}, such as:</P>
      <UL items={[
        "messages, attachments and conversation history stored by the Service;",
        "lead records, notes, tags and AI-generated summaries or classifications about you;",
        "Meta account identifiers and, for business users, connected account details, stored access permissions, and advertising data and insights stored by the Service;",
        "business user account and profile details, once the account is closed.",
      ]} />
    </>,
  },
  {
    id: "exceptions",
    title: "7. Data that may be kept, and data we do not control",
    children: <>
      <H3>Retention exceptions</H3>
      <P>We may keep limited data where the law requires or allows it, and only for as long as needed:</P>
      <UL items={[
        "billing, invoice, tax and accounting records required by Indian law;",
        "records needed to handle a legal claim, dispute, complaint or investigation, or to prevent fraud and abuse;",
        "a minimal record of your request and its outcome, to show we handled it;",
        <>copies in backups, which are removed within 30 days when those backups are overwritten, and are not used in the meantime;</>,
      ]} />
      <H3>Data held by others</H3>
      <UL items={[
        "Meta (Facebook, Instagram, WhatsApp) keeps its own copy of your messages and account data. To delete those, use Meta's or WhatsApp's own tools, such as deleting a conversation or your account in the app.",
        "A business you chatted with may have copied your details into its own systems. Please also contact that business directly.",
        "Our AI provider, OpenAI, states that it may keep API inputs and outputs for up to 30 days for abuse monitoring, after which they are deleted under OpenAI's policy unless the law requires longer. We cannot shorten that period for individual requests.",
      ]} />
    </>,
  },
  {
    id: "help",
    title: "8. Questions and grievances",
    children: <>
      <P>Grievance Officer: <B>{ADI_APP.grievanceOfficer}</B>, {ADI_APP.grievanceOfficerTitle}.</P>
      <P>For help, or if you are unhappy with how we handled your request, email <Email subject={`${ADI_APP.name}: deletion grievance`} />. If your grievance is not resolved, you may complain to the Data Protection Board of India. See our <Link href={ADI_PAGES.privacy.href} className={link}>Privacy Policy</Link> for more about your rights.</P>
    </>,
  },
];

export default function AdiDataDeletionPage() {
  return (
    <AdiLegalLayout
      current="deletion"
      title="User Data Deletion Instructions"
      intro={<>
        <p>You can ask {ADI_APP.operator} to delete your data from {ADI_APP.name} at any time by emailing <Email subject={SUBJECT} />.</p>
        <p>This page explains who can ask, what to include, how we verify your identity, what is deleted and what may need to be kept.</p>
      </>}
      sections={sections}
    />
  );
}
