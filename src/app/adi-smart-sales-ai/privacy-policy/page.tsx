import Link from "next/link";
import { AdiLegalLayout, B, Email, H3, P, UL, type AdiSection } from "@/components/adi-smart-sales/AdiLegalLayout";
import { ADI_APP, ADI_PAGES, adiPageMetadata } from "@/lib/adiSmartSales";

export const metadata = adiPageMetadata(
  ADI_PAGES.privacy.href,
  "Privacy Policy",
  "How ADI Smart Sales AI, operated by Abhiraj Digital Innovation, collects, uses, shares, retains and deletes data from Facebook Messenger, Instagram and WhatsApp Business conversations, AI processing and advertising insights.",
);

const sections: AdiSection[] = [
  {
    id: "who-we-are",
    title: "1. Who we are and what this policy covers",
    children: <>
      <P>{ADI_APP.name} (the &ldquo;Service&rdquo;) is a software application operated by <B>{ADI_APP.operator}</B>, a business based in {ADI_APP.country} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). The Service helps businesses manage customer conversations on Facebook Messenger, Instagram and WhatsApp Business, use AI to assist with replies and lead management, and review analytics and advertising performance.</P>
      <P>This policy applies to two groups of people:</P>
      <UL items={[
        <><B>Business users</B>: businesses and their staff who sign up for the Service and connect their Facebook Pages, Instagram professional accounts, WhatsApp Business accounts or Meta ad accounts.</>,
        <><B>Customers of business users</B>: people who send messages to, or receive messages from, a business that uses the Service on Messenger, Instagram or WhatsApp.</>,
      ]} />
      <P>When we process conversation data for a business user, that business decides why it communicates with its customers, and we process the data on its behalf and on its instructions. When we process data about our own business users (for example, account and billing details), we decide how that data is used. If you are a customer of a business that uses the Service, please also read that business&rsquo;s own privacy notice.</P>
      <P>Some features described here are in development. Where a feature is not yet available, this policy describes how data will be handled when it becomes available. This policy does not describe the website abhirajdigitalinnovation.com in general; see our <Link href="/privacy" className="text-blue-400 hover:text-blue-300">website Privacy Policy</Link> for that.</P>
    </>,
  },
  {
    id: "data-we-collect",
    title: "2. Information we collect",
    children: <>
      <H3>Information business users give us</H3>
      <UL items={[
        "Name, business name, email address, phone number and login details for the Service account.",
        "Details of the business, its products or services, and any reply templates, FAQs or instructions the business provides to guide AI-assisted replies.",
        "The Service is currently offered as a free pilot, so we do not collect payment details. If paid plans are introduced, we will update this policy and tell business users before any charge applies.",
      ]} />
      <H3>Information received from Meta when a business connects its accounts</H3>
      <P>With the permissions a business user grants through Meta&rsquo;s login and permission screens, we may receive:</P>
      <UL items={[
        "Facebook Page, Instagram professional account and WhatsApp Business Account identifiers, names and basic profile details.",
        "Messages, replies, attachments (such as images, documents, audio or location the customer chooses to share) and message status (sent, delivered, read) exchanged between the business and its customers.",
        "Customer identifiers provided by Meta for the conversation, such as a page-scoped or Instagram-scoped ID, public profile name and, for WhatsApp, the customer's phone number and WhatsApp profile name.",
        "Ad account, campaign, ad set and ad details, budgets, spend and performance insights (for example impressions, reach, clicks, leads and cost per result) as provided by Meta's advertising and insights tools.",
      ]} />
      <P>We only request the Meta permissions needed for the features a business uses. We do not receive Facebook, Instagram or WhatsApp passwords.</P>
      <H3>Information customers share in conversations</H3>
      <P>Customers may choose to share details in a chat, such as their name, phone number, email, city, product interest, order details or preferred time to be contacted. The Service may record these as lead details for the business. Please do not share sensitive information such as health details, financial account numbers, passwords or government ID numbers in a business chat unless the business specifically and lawfully needs it.</P>
      <H3>Technical information</H3>
      <P>When business users use the Service, we may collect technical data such as IP address, browser and device type, log-in times, pages or features used, and error logs, to operate and secure the Service.</P>
    </>,
  },
  {
    id: "how-we-use",
    title: "3. How we use information",
    children: <>
      <UL items={[
        "To receive, display, organise and send messages on behalf of business users on Messenger, Instagram and WhatsApp.",
        "To generate AI-assisted suggested replies, automated replies that the business has enabled, conversation summaries and lead classifications (see section 4).",
        "To create and update lead records and follow-up reminders for the business.",
        "To show business users analytics about their conversations and their own advertising performance.",
        "To prepare advertising analytics, recommendations and draft ad content for a business user to review. Advertising actions are carried out only with explicit human approval (see section 5).",
        "To provide support, respond to requests, and send service and security notices to business users.",
        "To maintain, secure and troubleshoot the Service, prevent misuse, and comply with legal obligations and Meta platform rules.",
      ]} />
      <P>We do <B>not</B> sell personal data or data obtained from Meta. We do not use customer conversations to target advertising, to build profiles for unrelated purposes, or to make decisions about anyone&rsquo;s eligibility for credit, employment, housing, insurance or similar opportunities. We do not use data obtained from Meta for surveillance.</P>
    </>,
  },
  {
    id: "ai-processing",
    title: "4. AI processing",
    children: <>
      <P>The Service uses AI language models to help businesses respond to customers. To do this, the text of a conversation (and relevant business information, such as product details or FAQs) is sent to an AI model, which returns a suggested reply, a summary or a lead classification.</P>
      <UL items={[
        <>AI provider: we use the <B>OpenAI API</B>. OpenAI is a third-party service provider that processes data on our instructions and may process it outside India, including in the United States. OpenAI does not own, operate or endorse {ADI_APP.name}.</>,
        <>Training: OpenAI states that data sent through its API is not used to train its models unless the customer opts in. Our policy is not to share customer messages, personal information, business data or conversation history with OpenAI for model training, and the optional data-sharing settings in our OpenAI organisation (sharing of API inputs and outputs, model feedback, and evaluation and fine-tuning data) are turned off.</>,
        <>OpenAI&rsquo;s own retention: separately from training, OpenAI states that it may keep API inputs and outputs for up to 30 days to monitor for abuse, unless the law requires longer. Our policy is to ask OpenAI not to store conversation state (the &ldquo;store=false&rdquo; option) wherever the API supports it. This does not remove OpenAI&rsquo;s abuse-monitoring retention, and it is not the same as zero data retention.</>,
        "We minimise what we send to OpenAI: only the conversation text and business information needed for the task, never passwords, access tokens or payment details.",
        "AI output can be wrong, incomplete or inappropriate. Businesses can review AI suggestions before sending, and businesses that enable automated replies remain responsible for them. Customers can ask to speak to a person at any time.",
        "AI is not used to make decisions that produce legal or similarly significant effects about a customer.",
        "Where required by Meta or WhatsApp policies or by law, businesses must tell customers when they are talking to an automated system.",
      ]} />
    </>,
  },
  {
    id: "advertising",
    title: "5. Advertising data and human control",
    children: <>
      <P>If a business user connects a Meta ad account, the Service reads campaign data and performance insights so the business can see results. AI may provide analytics, recommendations and draft advertising content. AI does <B>not</B> on its own:</P>
      <UL items={[
        "create or publish paid advertisements;",
        "increase advertising budgets or modify campaign spending;",
        "initiate advertising payments;",
        "activate or reactivate paid campaigns.",
      ]} />
      <P>Each of these actions happens only after an authorised person at the business explicitly approves that specific action. Advertising charges are billed by Meta to the business&rsquo;s own ad account; we do not hold advertising funds.</P>
      <P>Ad insights are used only to provide reports and recommendations to that business. We do not combine one business&rsquo;s ad data with another&rsquo;s or share it with other businesses.</P>
    </>,
  },
  {
    id: "sharing",
    title: "6. How information is shared",
    children: <>
      <P>We share information only as needed to provide the Service:</P>
      <UL items={[
        <><B>With the business user</B> whose accounts a conversation or ad data belongs to.</>,
        <><B>With Meta</B> (Facebook, Instagram and WhatsApp), to send and receive messages and to read or, with approval, act on ad accounts. Meta&rsquo;s own handling of data is covered by Meta&rsquo;s and WhatsApp&rsquo;s privacy policies.</>,
        <><B>With service providers</B> that host, store or process data for us, including our AI provider OpenAI (section 4) and our hosting provider Cloudflare. If we add other providers that process personal data, such as a database or email provider, we will list them here.</>,
        <><B>For legal reasons</B>: where required by law, court order or a lawful request from a government authority in India, or to protect the rights, safety or property of users, the public or us.</>,
        <><B>In a business transfer</B>: if the Service is merged, sold or transferred, subject to this policy or a notice to users.</>,
      ]} />
      <P>Our service providers are permitted to use the data only to perform services for us and must protect it. We do not allow any third party to use data obtained from Meta for its own purposes.</P>
    </>,
  },
  {
    id: "transfers",
    title: "7. Where information is processed",
    children: <>
      <P>We are based in {ADI_APP.country}. Meta, AI providers and other service providers may process data on servers outside India. Any such transfer will be made in line with applicable Indian law, including any restrictions notified by the Government of India.</P>
      <P>Our website is hosted on Cloudflare, whose global network may handle requests in data centres inside and outside India. The Service&rsquo;s main database is planned for the Mumbai, India region. That database has not been set up yet, so this describes our intended arrangement, not where data is stored today; we will update this policy once it is in use. We do not claim that all processing by third parties takes place in India.</P>
    </>,
  },
  {
    id: "retention",
    title: "8. How long we keep information",
    children: <>
      <P>We keep information only as long as needed for the purposes in this policy, to meet legal obligations, or to resolve disputes, and we delete data obtained from Meta when it is no longer needed for the Service, when the business user or Meta asks us to, or when a business disconnects its accounts, except where the law requires us to keep it. The periods below are maximums:</P>
      <UL items={[
        "Conversation messages and attachments: up to 12 months from the last message in the conversation.",
        "Lead records: up to 24 months from the last activity on the lead.",
        "Advertising data and insights: up to 24 months.",
        "Technical and security logs: up to 90 days.",
        <>Data of a business that closes its account or disconnects a Page or account: deleted within {ADI_APP.completeDeletionWithin}, except as below.</>,
        "Backups: deleted copies may remain in backups for up to 30 days until those backups are overwritten; backups are not used for any other purpose in the meantime.",
      ]} />
      <P>We keep data for a shorter time where a business deletes it earlier, or where the law or Meta&rsquo;s policies require it. We may keep limited data longer only where the law requires it (for example tax and accounting records), or to handle a legal claim, dispute, fraud or security investigation, and only for as long as that need lasts.</P>
    </>,
  },
  {
    id: "security",
    title: "9. Security",
    children: <>
      <P>We use reasonable safeguards appropriate to the nature of the data.</P>
      <H3>In place today</H3>
      <UL items={[
        "This website is served only over encrypted HTTPS.",
        "Meta's and OpenAI's APIs accept only encrypted HTTPS connections, so data the Service exchanges with them is encrypted in transit.",
        "No API keys, access tokens or app secrets are included in this website's public pages or source code.",
      ]} />
      <H3>Required by our security policy and being put in place for the Service</H3>
      <UL items={[
        "Two-factor authentication on all privileged accounts that support it.",
        "Production credentials kept only in server-side secret storage, never in code, public pages or logs.",
        "Least-privilege access: only people who need personal data to run or support the Service can reach it.",
      ]} />
      <P>No system is completely secure. If a personal data breach occurs, we will inform affected business users, affected individuals and the authorities as required by applicable law, including the Digital Personal Data Protection Act, 2023 and its Rules.</P>
    </>,
  },
  {
    id: "your-rights",
    title: "10. Your rights and choices",
    children: <>
      <P>Subject to applicable law, including the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, you may:</P>
      <UL items={[
        "ask for a summary of the personal data we process about you and how it is used;",
        "ask us to correct, complete or update your personal data;",
        <>ask us to delete your personal data (see our <Link href={ADI_PAGES.deletion.href} className="text-blue-400 hover:text-blue-300">User Data Deletion Instructions</Link>);</>,
        "withdraw consent where we rely on consent, which does not affect processing done before withdrawal;",
        "nominate another person to exercise your rights in the event of death or incapacity;",
        "raise a grievance with us, and if it is not resolved, complain to the Data Protection Board of India.",
      ]} />
      <P>To use these rights, email <Email subject={`${ADI_APP.name}: privacy request`} />. We may need to verify your identity first. If you are a customer of a business that uses the Service, we may also involve that business, because it controls its conversations with you.</P>
      <H3>Other choices</H3>
      <UL items={[
        "Customers can stop receiving WhatsApp messages from a business by asking the business to stop, or by blocking the business in WhatsApp. Businesses using the Service must honour opt-out requests.",
        "Business users can remove the Service's access at any time from their Facebook or Meta Business settings (Business Integrations), or by disconnecting accounts in the Service. Removing access stops new data from being received; to have stored data deleted, follow the deletion instructions.",
      ]} />
    </>,
  },
  {
    id: "children",
    title: "11. Children",
    children: <>
      <P>The Service is for businesses and is not directed at children. Business users must be at least 18 years old. We do not knowingly collect personal data of children for our own purposes. If you believe a child&rsquo;s data has been processed through the Service, contact us and we will work with the relevant business to address it.</P>
    </>,
  },
  {
    id: "changes",
    title: "12. Changes to this policy",
    children: <>
      <P>We may update this policy as the Service or the law changes. We will change the &ldquo;Last updated&rdquo; date above and, for material changes, notify business users by email or in the Service before the change applies.</P>
    </>,
  },
  {
    id: "contact",
    title: "13. Contact and grievances",
    children: <>
      <P>{ADI_APP.operator}, {ADI_APP.location}<br />Email: <Email subject={`${ADI_APP.name}: privacy question`} /></P>
      <P>Grievance Officer: <B>{ADI_APP.grievanceOfficer}</B>, {ADI_APP.grievanceOfficerTitle}, at the email above. We acknowledge grievances and privacy requests within {ADI_APP.acknowledgeWithin} and respond within the time required by applicable law.</P>
    </>,
  },
];

export default function AdiPrivacyPolicyPage() {
  return (
    <AdiLegalLayout
      current="privacy"
      title="Privacy Policy"
      intro={<p>This Privacy Policy explains how {ADI_APP.name} collects, uses, shares, protects, keeps and deletes information when businesses use it to communicate with customers on Facebook Messenger, Instagram and WhatsApp Business, and to review advertising performance.</p>}
      sections={sections}
    />
  );
}
