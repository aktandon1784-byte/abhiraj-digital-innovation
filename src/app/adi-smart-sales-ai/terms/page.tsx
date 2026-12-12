import Link from "next/link";
import { AdiLegalLayout, B, Email, P, UL, type AdiSection } from "@/components/adi-smart-sales/AdiLegalLayout";
import { ADI_APP, ADI_PAGES, adiPageMetadata } from "@/lib/adiSmartSales";

export const metadata = adiPageMetadata(
  ADI_PAGES.terms.href,
  "Terms of Service",
  "Terms for using ADI Smart Sales AI by Abhiraj Digital Innovation: permitted use, Meta and WhatsApp platform rules, AI limitations, human oversight, account responsibilities and manual advertising authorisation.",
);

const link = "text-blue-400 hover:text-blue-300";

const sections: AdiSection[] = [
  {
    id: "agreement",
    title: "1. Agreement",
    children: <>
      <P>These Terms of Service (&ldquo;Terms&rdquo;) govern use of {ADI_APP.name} (the &ldquo;Service&rdquo;), operated by {ADI_APP.operator}, {ADI_APP.country} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By creating an account, connecting a Meta account, or using the Service, you agree to these Terms on behalf of yourself and the business you represent (&ldquo;you&rdquo;). If you do not agree, do not use the Service.</P>
      <P>Our <Link href={ADI_PAGES.privacy.href} className={link}>Privacy Policy</Link> explains how data is handled and forms part of these Terms.</P>
    </>,
  },
  {
    id: "service",
    title: "2. The Service",
    children: <>
      <P>The Service helps businesses manage customer conversations on Facebook Messenger, Instagram and WhatsApp Business; suggest or send AI-assisted replies; organise leads; and view analytics and advertising performance with recommendations. Features may be added, changed or withdrawn, and some features may be in development or offered as a pilot. AI features use the OpenAI API as a third-party service provider. The Service is not owned, operated, endorsed or sponsored by Meta Platforms, Inc., WhatsApp LLC or OpenAI.</P>
    </>,
  },
  {
    id: "accounts",
    title: "3. Eligibility and account responsibilities",
    children: <>
      <UL items={[
        "You must be at least 18 years old and able to enter into a binding contract, and you must use the Service for business purposes.",
        "You must have authority to connect each Facebook Page, Instagram account, WhatsApp Business account and ad account you connect, and to grant the permissions you approve.",
        "You are responsible for the accuracy of your account information, for keeping log-in details secure, for everyone you give access to, and for all activity under your account.",
        "Never share passwords, access tokens or app secrets with anyone, including us. Tell us promptly at the email below if you suspect unauthorised access.",
      ]} />
    </>,
  },
  {
    id: "platform-rules",
    title: "4. Meta and WhatsApp platform rules",
    children: <>
      <P>Your use of messaging and advertising features is also subject to Meta&rsquo;s terms and policies, including the Meta Terms of Service, Meta Platform Terms, Meta Commercial Terms, Advertising Standards, the WhatsApp Business Terms of Service, the WhatsApp Business Messaging Policy and the WhatsApp Commerce Policy. You agree to comply with them. In particular, you must:</P>
      <UL items={[
        "get any opt-in or permission required before messaging people on WhatsApp, and honour every request to stop messaging;",
        "respect Meta's messaging windows, message template rules and rate limits, and not try to get around them;",
        "make clear, where required, that customers may be talking to an automated system, and offer a way to reach a person;",
        "give your customers any privacy notice required by law about how you use their data, including through the Service;",
        "only promote goods and services allowed under Meta's commerce and advertising policies.",
      ]} />
      <P>Meta may limit, suspend or change access to its platforms at any time. We are not responsible for Meta&rsquo;s decisions, outages or policy changes, or for restrictions Meta places on your accounts.</P>
    </>,
  },
  {
    id: "acceptable-use",
    title: "5. Acceptable use",
    children: <>
      <P>You must not use the Service to:</P>
      <UL items={[
        "send spam, unsolicited bulk messages or messages to people who have opted out;",
        "send content that is unlawful, fraudulent, misleading, harassing, hateful, sexually explicit or that infringes anyone's rights;",
        "sell or promote prohibited or restricted goods or services, including in violation of Meta's commerce and advertising policies;",
        "request or collect sensitive data (such as full payment card numbers, passwords or government ID numbers) through chat unless lawfully required and permitted by Meta's policies;",
        "impersonate any person or business, or misrepresent your identity or affiliation;",
        "scrape, sell, license or share data obtained from Meta, or use it for surveillance, discrimination or eligibility decisions;",
        "reverse engineer, overload, probe or interfere with the Service or its security, or access it by automated means we have not provided;",
        "break any applicable law, including the Information Technology Act, 2000, the Digital Personal Data Protection Act, 2023 and consumer protection laws.",
      ]} />
    </>,
  },
  {
    id: "ai",
    title: "6. AI limitations and human oversight",
    children: <>
      <UL items={[
        <><B>AI can be wrong.</B> AI-generated replies, summaries, lead scores and recommendations may be inaccurate, incomplete, out of date or unsuitable. They are not legal, financial, medical or other professional advice.</>,
        <><B>You stay responsible.</B> You are responsible for every message sent from your accounts, including AI-assisted and automated replies you enable. Review AI suggestions, keep your product, price and policy information up to date, and do not let AI make promises you cannot keep.</>,
        <><B>Human handover.</B> You must monitor conversations, provide a way for customers to reach a person, and take over when a customer asks or when AI is not appropriate, such as complaints, refunds, safety or legal matters.</>,
        <><B>No guaranteed results.</B> We do not guarantee any number of leads, sales, response rates or advertising results.</>,
      ]} />
    </>,
  },
  {
    id: "advertising",
    title: "7. Advertising: manual authorisation only",
    children: <>
      <P>Advertising operations, budgets and spending remain under your explicit human control:</P>
      <UL items={[
        "AI may provide analytics, recommendations and draft advertising content.",
        "AI will not independently create or publish paid ads, increase budgets, modify campaign spending, initiate advertising payments, or activate or reactivate paid campaigns. The Service also will not edit, pause or delete ads. Each such action happens only when an authorised person on your account explicitly approves that specific action at the time.",
        "Approval of one action does not authorise any other or future action. The Service does not run automatic or rule-based spending changes without your separate approval for each change.",
        "You are responsible for reviewing each action before approving it, for your ads complying with Meta's Advertising Standards and the law, and for all charges billed by Meta to your ad account.",
        "We do not hold or pay advertising funds on your behalf.",
      ]} />
    </>,
  },
  {
    id: "your-data",
    title: "8. Your data and content",
    children: <>
      <P>You keep ownership of your business content and your customer conversations. You give us permission to host, process and transmit them only as needed to provide, secure and support the Service, and as described in the Privacy Policy. You confirm you have the rights and any required notices or consents to provide this data to us. We process your customers&rsquo; data on your behalf and on your instructions.</P>
    </>,
  },
  {
    id: "fees",
    title: "9. Fees",
    children: <>
      <P>The Service is currently offered as a <B>free pilot</B>. We will not charge subscription fees without telling you the price, billing terms and refund terms in advance and getting your agreement. Charges from third parties, such as Meta advertising charges or WhatsApp conversation charges billed by Meta or its partners, are separate from the Service and are your responsibility.</P>
    </>,
  },
  {
    id: "ip",
    title: "10. Our intellectual property",
    children: <>
      <P>The Service, its software, design and branding belong to {ADI_APP.operator} or its licensors. We give you a limited, non-exclusive, non-transferable right to use the Service for your business while these Terms apply. Feedback you give us may be used to improve the Service without obligation to you.</P>
    </>,
  },
  {
    id: "suspension",
    title: "11. Suspension and termination",
    children: <>
      <P>You may stop using the Service and disconnect your accounts at any time. We may suspend or end your access, with notice where reasonable, if you breach these Terms or Meta&rsquo;s policies, if required by law or by Meta, or to protect the Service or other users. After termination, data is handled as described in the Privacy Policy and the <Link href={ADI_PAGES.deletion.href} className={link}>User Data Deletion Instructions</Link>.</P>
    </>,
  },
  {
    id: "disclaimers",
    title: "12. Disclaimers and limitation of liability",
    children: <>
      <P>To the extent permitted by law, the Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties that it will be uninterrupted, error-free or fit for a particular purpose. It depends on third-party platforms such as Meta and AI providers that we do not control.</P>
      <P>To the extent permitted by law, we are not liable for indirect, incidental, special or consequential losses, or for loss of profits, revenue, data or goodwill, or for advertising spend that you approved.</P>
      <P>To the extent permitted by law, our total aggregate liability to each customer for all claims relating to the Service is limited to:</P>
      <UL items={[
        <>during the free pilot: <B>INR 5,000</B>;</>,
        <>once you are on a paid subscription: <B>INR 5,000 or the subscription fees you actually paid in the three months before the claim arose, whichever is higher</B>.</>,
      ]} />
      <P>These limits do not apply to liability for:</P>
      <UL items={[
        "fraud or fraudulent misrepresentation;",
        "wilful misconduct;",
        "gross negligence;",
        "our liability under applicable data protection law;",
        "advertising spend that you did not authorise and that was caused by our own actions or a failure of our systems;",
        "any other liability that cannot lawfully be limited or excluded.",
      ]} />
      <P>Nothing in these Terms takes away any mandatory statutory right or legal remedy you have under Indian law.</P>
    </>,
  },
  {
    id: "indemnity",
    title: "13. Indemnity",
    children: <>
      <P>You agree to compensate us for reasonable losses and costs arising from claims by third parties, including Meta or your customers, caused by your breach of these Terms, Meta&rsquo;s policies or the law, or by content you send through the Service.</P>
    </>,
  },
  {
    id: "law",
    title: "14. Governing law and disputes",
    children: <>
      <P>These Terms are governed by the laws of India. We will first try to resolve any dispute informally through the contact below. Subject to any mandatory rights you have under applicable law, the courts of competent jurisdiction at Baloda Bazar, Chhattisgarh, India will have jurisdiction.</P>
    </>,
  },
  {
    id: "changes",
    title: "15. Changes to these Terms",
    children: <>
      <P>We may update these Terms. We will change the &ldquo;Last updated&rdquo; date and, for material changes, notify you by email or in the Service before they apply. Continuing to use the Service after changes take effect means you accept them.</P>
    </>,
  },
  {
    id: "contact",
    title: "16. Contact",
    children: <>
      <P>{ADI_APP.operator}, {ADI_APP.location}<br />Email: <Email subject={`${ADI_APP.name}: terms question`} /></P>
      <P>Grievance Officer: {ADI_APP.grievanceOfficer}, {ADI_APP.grievanceOfficerTitle}</P>
    </>,
  },
];

export default function AdiTermsPage() {
  return (
    <AdiLegalLayout
      current="terms"
      title="Terms of Service"
      intro={<p>These Terms explain how businesses may use {ADI_APP.name}, the limits of its AI features, the need for human oversight, your account responsibilities, and how advertising actions require your manual authorisation.</p>}
      sections={sections}
    />
  );
}
