import type { Metadata } from "next";
import { GharMitraLegalLayout, LegalParagraph, type LegalSection } from "@/components/gharmitra/GharMitraLegalLayout";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms & Conditions | GharMitra",
  description: "Terms for customers and independent providers using GharMitra.",
  alternates: { canonical: `${SITE_URL}/gharmitra/terms` },
};

const sections: LegalSection[] = [
  {
    title: "Platform and independent providers",
    hindiTitle: "प्लेटफ़ॉर्म और स्वतंत्र प्रदाता",
    children: <>
      <LegalParagraph>GharMitra helps customers find independent service providers. Providers are responsible for their work, tools and applicable qualifications or licences. Use accurate account and booking information and treat other users respectfully.</LegalParagraph>
      <LegalParagraph lang="hi">GharMitra ग्राहकों को स्वतंत्र सेवा प्रदाता ढूँढने में मदद करता है। प्रदाता अपने काम, उपकरण और लागू योग्यताओं या लाइसेंस के लिए ज़िम्मेदार हैं। खाते और बुकिंग की सही जानकारी दें और दूसरे उपयोगकर्ताओं के साथ सम्मान से व्यवहार करें।</LegalParagraph>
    </>,
  },
  {
    title: "Charges, estimates and payments",
    hindiTitle: "शुल्क, अनुमान और भुगतान",
    children: <>
      <LegalParagraph>Providers set their visit and labour charges. GharMitra’s commission is 10% on visit and labour charges and 0% on materials, pickup and drop-off. A provider accepting a request does not confirm the booking. Where a visit fee applies, wait for payment verification and booking confirmation in the app. Pay only through the authorized in-app checkout when enabled. If it is unavailable, do not pay outside the app. Approve the itemized estimate and any price or scope changes before work begins. Never share a login OTP. Give the arrival OTP only after the provider arrives.</LegalParagraph>
      <LegalParagraph lang="hi">प्रदाता विज़िट और श्रम शुल्क स्वयं तय करते हैं। GharMitra का कमीशन विज़िट और श्रम शुल्क पर 10% तथा सामग्री, पिकअप और ड्रॉप पर 0% है। प्रदाता के अनुरोध स्वीकार करने से बुकिंग पक्की नहीं होती। जहाँ विज़िट शुल्क लागू हो, ऐप में भुगतान सत्यापन और बुकिंग की पुष्टि की प्रतीक्षा करें। सुविधा चालू होने पर केवल ऐप में अधिकृत चेकआउट से भुगतान करें। सुविधा उपलब्ध न हो तो ऐप के बाहर भुगतान न करें। काम शुरू होने से पहले मदवार अनुमान और कीमत या काम के दायरे में बदलाव मंज़ूर करें। लॉगिन OTP किसी को न दें। आगमन OTP प्रदाता के पहुँचने पर ही दें।</LegalParagraph>
    </>,
  },
  {
    title: "Complaints and applicable rights",
    hindiTitle: "शिकायत और लागू अधिकार",
    children: <>
      <LegalParagraph>To report a safety, service or payment issue, use in-app support where available or the official email below. See the refund and cancellation policy for visit fees and payment disputes. Your statutory rights remain available.</LegalParagraph>
      <LegalParagraph lang="hi">सुरक्षा, सेवा या भुगतान की समस्या के लिए ऐप में उपलब्ध सहायता या नीचे दिए आधिकारिक ईमेल का उपयोग करें। विज़िट शुल्क और भुगतान विवादों के लिए रिफंड व रद्दीकरण नीति देखें। आपके वैधानिक अधिकार सुरक्षित हैं।</LegalParagraph>
    </>,
  },
];

export default function PolicyPage() {
  return <GharMitraLegalLayout eyebrow="TERMS & CONDITIONS" title="Terms & Conditions" hindiTitle="नियम और शर्तें" description="Terms for customers and independent providers using GharMitra." sections={sections} />;
}
