import type { Metadata } from "next";
import { GharMitraLegalLayout, LegalParagraph, type LegalSection } from "@/components/gharmitra/GharMitraLegalLayout";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy | GharMitra",
  description: "When a visit fee may be refunded and how to report a payment or booking problem.",
  alternates: { canonical: `${SITE_URL}/gharmitra/refund-and-cancellation` },
};

const sections: LegalSection[] = [
  {
    title: "Visit charge and verified arrival",
    hindiTitle: "विज़िट शुल्क और सत्यापित आगमन",
    children: <>
      <LegalParagraph>The home visit fee covers travel, attendance and initial inspection. After payment, actual arrival and valid Arrival OTP confirmation, the completed visit fee is ordinarily non-refundable if you decline the estimate or choose another provider. The Arrival OTP confirms arrival. Confirm an estimate separately.</LegalParagraph>
      <LegalParagraph lang="hi">होम विज़िट शुल्क में यात्रा, आगमन और प्रारंभिक निरीक्षण शामिल हैं। भुगतान, वास्तविक आगमन और वैध आगमन OTP की पुष्टि के बाद, अनुमान अस्वीकार करने या दूसरा प्रदाता चुनने पर पूर्ण विज़िट का शुल्क सामान्यतः वापस नहीं होता। आगमन OTP से आगमन की पुष्टि होती है। अनुमान की स्वीकृति अलग से दें।</LegalParagraph>
    </>,
  },
  {
    title: "How to request help",
    hindiTitle: "सहायता कैसे लें",
    children: <>
      <LegalParagraph>To cancel, request cancellation from your booking where available or contact support promptly with the booking reference. Check the status before assuming cancellation is complete. Report duplicate or incorrect charges, failed payments, disputed arrivals or serious service issues with any payment reference. If debited without confirmation, contact support before paying again. Refunds depend on the circumstances, verified payments and earlier refunds. A pending refund is not a credit. Your statutory rights remain available. If the provider cancels or does not arrive, report it and do not give the arrival OTP. The provider should record the cancellation promptly. GHAR MITRA reviews the booking, arrival and verified payment records to determine the applicable remedy. If a refund is due, follow it through the authorized payment channel. Never pay a fee or share an OTP to receive a refund.</LegalParagraph>
      <LegalParagraph lang="hi">रद्द करने के लिए बुकिंग में उपलब्ध विकल्प से अनुरोध करें या बुकिंग संदर्भ देकर तुरंत सहायता लें। रद्दीकरण पूरा हुआ या नहीं, स्थिति देखकर जाँचें। दोहरे या गलत शुल्क, विफल भुगतान, आगमन पर विवाद या सेवा की गंभीर समस्या के लिए उपलब्ध भुगतान संदर्भ दें। राशि कटने पर पुष्टि न मिले तो दोबारा भुगतान से पहले सहायता लें। रिफंड परिस्थितियों, सत्यापित भुगतान और पुराने रिफंड पर निर्भर है। लंबित रिफंड का अर्थ खाते में पैसे आना नहीं है। आपके वैधानिक अधिकार सुरक्षित हैं। प्रदाता रद्द करे या न पहुँचे तो सूचना दें और आगमन OTP न दें। प्रदाता रद्दीकरण तुरंत दर्ज करे। लागू समाधान तय करने के लिए घर मित्र बुकिंग, आगमन और सत्यापित भुगतान रिकॉर्ड की समीक्षा करता है। रिफंड देय हो तो उसकी स्थिति अधिकृत भुगतान माध्यम से देखें। रिफंड पाने के लिए कोई शुल्क या OTP न दें।</LegalParagraph>
    </>,
  },
];

export default function PolicyPage() {
  return <GharMitraLegalLayout eyebrow="REFUND AND CANCELLATION" title="Refund and Cancellation Policy" hindiTitle="रिफंड और रद्दीकरण नीति" description="When a visit fee may be refunded and how to report a payment or booking problem." sections={sections} />;
}
