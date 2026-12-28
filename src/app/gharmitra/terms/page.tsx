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
      <LegalParagraph>Abhiraj Digital Innovation operates GHAR MITRA, a digital platform connecting customers with independent service providers. GHAR MITRA does not perform the household services. Providers work independently and set their home visit, labour and other permitted charges. Providers are responsible for their work, tools, safety and required qualifications or licences. Customers must describe the job accurately and provide safe access. Both parties must use accurate information and treat each other respectfully.</LegalParagraph>
      <LegalParagraph lang="hi">घर मित्र, अभिराज डिजिटल इनोवेशन द्वारा संचालित एक डिजिटल सेवा प्लेटफॉर्म है, जो ग्राहकों और स्वतंत्र सेवा प्रदाताओं को जोड़ता है। घर मित्र स्वयं घरेलू सेवाएँ प्रदान नहीं करता। सेवा प्रदाता स्वतंत्र रूप से कार्य करते हैं और अपने Home Visit Charge, Labour Charge तथा अन्य अनुमत सेवा शुल्क स्वयं निर्धारित करते हैं। प्रदाता अपने काम, उपकरण, सुरक्षा और आवश्यक योग्यता या लाइसेंस के लिए ज़िम्मेदार हैं। ग्राहक काम की सही जानकारी दें और सुरक्षित प्रवेश उपलब्ध कराएँ। दोनों पक्ष सही विवरण दें और एक-दूसरे से सम्मानपूर्वक व्यवहार करें।</LegalParagraph>
    </>,
  },
  {
    title: "Charges, estimates and payments",
    hindiTitle: "शुल्क, अनुमान और भुगतान",
    children: <>
      <LegalParagraph>GHAR MITRA charges providers 10% of the home visit charge and 10% of the labour charge, calculated separately. Commission is 0% on materials and 0% on pickup and drop-off. Book only in the app. When payments are enabled, pay only through the authorized in-app Razorpay checkout. Cash, direct payments to a personal UPI ID and other unauthorized arrangements are prohibited. If checkout is unavailable, stop. Provider acceptance alone does not confirm a booking. If a visit payment is due, wait for verified payment and booking confirmation before departure. Customers may accept or decline an itemized estimate. Providers must obtain approval before starting work or changing scope or price. Never share a login OTP. Give the arrival OTP only after actual arrival.</LegalParagraph>
      <LegalParagraph lang="hi">घर मित्र प्रदाता से घर आने के शुल्क (Home Visit) पर 10% और श्रम शुल्क (Labour) पर 10% कमीशन अलग-अलग लेता है। सामग्री (Material) पर 0% और पिकअप-ड्रॉप पर 0% कमीशन है। बुकिंग केवल ऐप में करें। भुगतान चालू होने पर केवल ऐप के अधिकृत Razorpay चेकआउट से भुगतान करें। नकद, निजी UPI पर सीधे भुगतान या अन्य अनधिकृत व्यवस्था की अनुमति नहीं है। चेकआउट उपलब्ध न हो तो भुगतान न करें। प्रदाता की स्वीकृति से बुकिंग पक्की नहीं होती। विज़िट शुल्क देय हो तो भुगतान सत्यापन और बुकिंग की पुष्टि के बाद ही प्रदाता रवाना हो। ग्राहक मदवार अनुमान मंज़ूर या अस्वीकार कर सकते हैं। प्रदाता काम शुरू करने या दायरा या कीमत बदलने से पहले मंज़ूरी लें। लॉगिन OTP किसी को न दें। आगमन OTP प्रदाता के पहुँचने पर ही दें।</LegalParagraph>
    </>,
  },
  {
    title: "Complaints and applicable rights",
    hindiTitle: "शिकायत और लागू अधिकार",
    children: <>
      <LegalParagraph>For a service, safety, cancellation or payment complaint, use in-app support where available or contact the officer below. Include the booking reference, if available, and a brief description. Providers should respond with relevant service records. GHAR MITRA reviews booking and payment records and coordinates resolution with both parties. See the Refund and Cancellation Policy. You retain your rights under applicable consumer law and may use other consumer grievance and dispute resolution channels.<br /><strong>Grievance Officer</strong> — Dr. Arvind Kumar Tandon, Proprietor &amp; Grievance Officer, Abhiraj Digital Innovation. D-07, Laxman Vihar Colony, Lavan Road, Baloda Bazar, Chhattisgarh, India. <a href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a></LegalParagraph>
      <LegalParagraph lang="hi">सेवा, सुरक्षा, रद्दीकरण या भुगतान की शिकायत के लिए ऐप की सहायता सुविधा उपलब्ध हो तो उसका उपयोग करें या नीचे दिए अधिकारी से संपर्क करें। समस्या का संक्षिप्त विवरण और उपलब्ध हो तो बुकिंग संदर्भ दें। प्रदाता संबंधित सेवा रिकॉर्ड के साथ जवाब दें। घर मित्र बुकिंग और भुगतान रिकॉर्ड की जाँच कर समाधान के लिए दोनों पक्षों से समन्वय करता है। रिफंड और रद्दीकरण नीति देखें। आपके लागू उपभोक्ता अधिकार सुरक्षित हैं। आप अन्य उपभोक्ता शिकायत और विवाद निवारण माध्यम भी अपना सकते हैं।<br /><strong>शिकायत अधिकारी</strong> — डॉ. अरविंद कुमार टंडन, प्रोप्राइटर एवं शिकायत अधिकारी, अभिराज डिजिटल इनोवेशन। डी-07, लक्ष्मण विहार कॉलोनी, लवन रोड, बलौदा बाज़ार, छत्तीसगढ़, भारत। <a href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a></LegalParagraph>
    </>,
  },
];

export default function PolicyPage() {
  return <GharMitraLegalLayout eyebrow="TERMS & CONDITIONS" title="Terms & Conditions" hindiTitle="नियम और शर्तें" description="Terms for customers and independent providers using GharMitra." sections={sections} />;
}
