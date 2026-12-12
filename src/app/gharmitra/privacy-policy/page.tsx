import type { Metadata } from "next";
import { unlistedPageSeo } from "@/lib/seo";
import { GharMitraLegalLayout, LegalList, LegalParagraph, type LegalSection } from "@/components/gharmitra/GharMitraLegalLayout";

export const metadata: Metadata = {
  // The root layout's title template already appends " | Abhiraj Digital Innovation".
  title: "GharMitra Privacy Policy Draft",
  description: "Bilingual draft privacy policy for the planned GharMitra home services marketplace.",
  ...unlistedPageSeo("/gharmitra/privacy-policy", { title: "GharMitra Privacy Policy Draft | GharMitra (घर मित्र)", description: "Bilingual draft privacy policy for the planned GharMitra home services marketplace." }),
};

const sections: LegalSection[] = [
  {
    title: "1. Scope and status of this draft",
    hindiTitle: "1. इस मसौदे का दायरा और स्थिति",
    children: <>
      <LegalParagraph>This draft is intended for GharMitra customers and independent service providers. The current website is an informational product page. GharMitra mobile-app features and data flows remain subject to implementation and owner confirmation.</LegalParagraph>
      <LegalParagraph>यह मसौदा GharMitra ग्राहकों और स्वतंत्र सेवा प्रदाताओं के लिए है। वर्तमान वेबसाइट जानकारी देने वाला उत्पाद पृष्ठ है। मोबाइल ऐप की सुविधाएँ और डेटा प्रवाह कार्यान्वयन तथा स्वामी की पुष्टि के अधीन हैं।</LegalParagraph>
    </>,
  },
  {
    title: "2. Information that may be collected",
    hindiTitle: "2. एकत्र की जा सकने वाली जानकारी",
    children: <>
      <LegalParagraph>Depending on the confirmed app flow, GharMitra may request customer or provider information such as name, mobile number, OTP verification records, address, service profile, profile photo, identity documents, PAN, bank details, booking details, payment records, complaints, and communications.</LegalParagraph>
      <LegalParagraph>पुष्ट ऐप प्रक्रिया के अनुसार GharMitra नाम, मोबाइल नंबर, OTP सत्यापन रिकॉर्ड, पता, सेवा प्रोफ़ाइल, प्रोफ़ाइल फोटो, पहचान दस्तावेज़, PAN, बैंक विवरण, बुकिंग विवरण, भुगतान रिकॉर्ड, शिकायतें और संचार जैसी जानकारी मांग सकता है।</LegalParagraph>
      <LegalParagraph>Only information required for a confirmed purpose should be requested. The exact fields, mandatory status, and storage locations must be confirmed before launch.</LegalParagraph>
      <LegalParagraph>केवल पुष्टि किए गए उद्देश्य के लिए आवश्यक जानकारी मांगी जानी चाहिए। लॉन्च से पहले सटीक फ़ील्ड, अनिवार्यता और संग्रह स्थान की पुष्टि आवश्यक है।</LegalParagraph>
    </>,
  },
  {
    title: "3. Purpose and permissions",
    hindiTitle: "3. उद्देश्य और अनुमतियाँ",
    children: <>
      <LegalList items={[
        <>Mobile OTP may be used to verify a phone number and help protect account access. / मोबाइल OTP का उपयोग फोन नंबर सत्यापित करने और खाते की पहुंच में सहायता के लिए किया जा सकता है।</>,
        <>Profile photos and service information may help customers identify a provider or help a provider present their services. / प्रोफ़ाइल फोटो और सेवा जानकारी ग्राहक को प्रदाता पहचानने या प्रदाता को अपनी सेवा प्रस्तुत करने में मदद कर सकती है।</>,
        <>Identity documents, PAN, and bank details may be requested for provider onboarding, compliance, settlement, or verification only if those flows are actually implemented. / पहचान दस्तावेज़, PAN और बैंक विवरण केवल प्रदाता ऑनबोर्डिंग, अनुपालन, निपटान या सत्यापन के लिए तभी मांगे जा सकते हैं जब ये प्रक्रियाएँ वास्तव में लागू हों।</>,
        <>GPS or location permission may be requested for address selection, service-area discovery, arrival coordination, or navigation if enabled. Permission should be optional where the feature does not require it. / GPS या स्थान अनुमति पता चुनने, सेवा क्षेत्र खोजने, आगमन समन्वय या नेविगेशन के लिए मांगी जा सकती है, यदि सुविधा सक्षम हो। जहाँ आवश्यक न हो वहाँ अनुमति वैकल्पिक होनी चाहिए।</>,
      ]} />
    </>,
  },
  {
    title: "4. Bookings, payments, and sharing",
    hindiTitle: "4. बुकिंग, भुगतान और साझा करना",
    children: <>
      <LegalParagraph>Booking and payment records may be used to create, confirm, support, reconcile, and resolve a service transaction. Information may be shared with the customer, relevant independent provider, payment or verification partners, technical service providers, professional advisers, regulators, or law-enforcement authorities where appropriate and lawful.</LegalParagraph>
      <LegalParagraph>बुकिंग और भुगतान रिकॉर्ड का उपयोग सेवा लेन-देन बनाने, पुष्टि करने, सहायता देने, मिलान करने और विवाद सुलझाने के लिए किया जा सकता है। जानकारी ग्राहक, संबंधित स्वतंत्र प्रदाता, भुगतान या सत्यापन साझेदार, तकनीकी सेवा प्रदाता, पेशेवर सलाहकार, नियामक या कानून-प्रवर्तन प्राधिकरण के साथ उचित और कानूनी स्थिति में साझा की जा सकती है।</LegalParagraph>
      <LegalParagraph>Razorpay is planned for authorized in-app payments. The exact payment fields sent to Razorpay, records kept by GharMitra, other data recipients, and any cross-border transfers remain subject to owner verification.</LegalParagraph>
      <LegalParagraph>अधिकृत इन-ऐप भुगतान के लिए Razorpay का उपयोग नियोजित है। Razorpay को भेजे जाने वाले भुगतान विवरण, GharMitra द्वारा रखे जाने वाले रिकॉर्ड, डेटा पाने वाले अन्य पक्ष और किसी भी सीमा-पार स्थानांतरण की पुष्टि स्वामी द्वारा की जानी बाकी है।</LegalParagraph>
    </>,
  },
  {
    title: "5. Retention, deletion, and security",
    hindiTitle: "5. संग्रह अवधि, हटाना और सुरक्षा",
    children: <>
      <LegalParagraph>Information should be retained only for as long as needed for the confirmed purpose, account support, dispute handling, legal obligations, settlements, or legitimate records. This draft does not set a fixed retention period because the actual systems and legal requirements have not been confirmed.</LegalParagraph>
      <LegalParagraph>जानकारी को पुष्टि किए गए उद्देश्य, खाता सहायता, विवाद निपटान, कानूनी दायित्व, भुगतान निपटान या वैध रिकॉर्ड के लिए आवश्यक अवधि तक ही रखा जाना चाहिए। वास्तविक सिस्टम और कानूनी आवश्यकताओं की पुष्टि न होने के कारण यह मसौदा निश्चित अवधि नहीं बताता।</LegalParagraph>
      <LegalParagraph>Reasonable administrative, technical, and access controls should be selected for the deployed system. This draft does not claim encryption, certification, absolute security, or any other control unless verified by the owner and implementation team.</LegalParagraph>
      <LegalParagraph>तैनात सिस्टम के लिए उचित प्रशासनिक, तकनीकी और एक्सेस नियंत्रण चुने जाने चाहिए। स्वामी और कार्यान्वयन टीम द्वारा सत्यापित किए बिना यह मसौदा एन्क्रिप्शन, प्रमाणन, पूर्ण सुरक्षा या किसी अन्य नियंत्रण का दावा नहीं करता।</LegalParagraph>
    </>,
  },
  {
    title: "6. Requests and grievance contact",
    hindiTitle: "6. अनुरोध और शिकायत संपर्क",
    children: <>
      <LegalParagraph>For privacy questions, access, correction or deletion requests, or grievances, contact <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a>. In your initial message, include only the details needed to identify your account or request. Keep identity documents out of email.</LegalParagraph>
      <LegalParagraph>गोपनीयता संबंधी सवाल, जानकारी देखने, सुधारने या हटाने के अनुरोध, या शिकायत के लिए <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a> पर संपर्क करें। पहले संदेश में केवल खाते या अनुरोध की पहचान के लिए ज़रूरी जानकारी दें। पहचान दस्तावेज़ ईमेल से न भेजें।</LegalParagraph>
    </>,
  },
];

export default function GharMitraPrivacyPolicyPage() {
  return <GharMitraLegalLayout eyebrow="PRIVACY POLICY" title="Privacy Policy" hindiTitle="गोपनीयता नीति" description="Bilingual working draft for customer and independent provider information used by the planned GharMitra home services marketplace." sections={sections} />;
}
