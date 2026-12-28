import type { Metadata } from "next";
import { GharMitraLegalLayout, LegalParagraph, type LegalSection } from "@/components/gharmitra/GharMitraLegalLayout";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy | GharMitra",
  description: "Information about how GharMitra uses account, booking and provider information.",
  alternates: { canonical: `${SITE_URL}/gharmitra/privacy-policy` },
};

const sections: LegalSection[] = [
  {
    title: "Who this policy covers",
    hindiTitle: "यह नीति किसके लिए है",
    children: <>
      <LegalParagraph>Abhiraj Digital Innovation operates GharMitra. This policy covers visitors to the GharMitra website, customers and independent service providers using the app. Our policy limits collection to information reasonably needed for sign-in, identification, booking, service delivery, provider checks, authorized payments and settlements, fraud prevention, support and legal duties.</LegalParagraph>
      <LegalParagraph lang="hi">GharMitra का संचालन Abhiraj Digital Innovation करता है। यह नीति GharMitra वेबसाइट के आगंतुकों, ऐप इस्तेमाल करने वाले ग्राहकों और स्वतंत्र सेवा प्रदाताओं पर लागू है। हमारी नीति के अनुसार केवल लॉगिन, पहचान, बुकिंग, सेवा, प्रदाता सत्यापन, अधिकृत भुगतान और निपटान, धोखाधड़ी की रोकथाम, सहायता और कानूनी दायित्वों के लिए ज़रूरी जानकारी ली जानी चाहिए।</LegalParagraph>
    </>,
  },
  {
    title: "Account and booking information",
    hindiTitle: "खाता और बुकिंग की जानकारी",
    children: <>
      <LegalParagraph>We use your mobile number and a one-time password (OTP) to sign you in. We use profile details, saved addresses, service locations, photos, messages and support requests to arrange work and handle problems. We share booking details with customers and assigned providers to arrange the service. Device tokens and notification read status help us deliver and manage alerts. Features that use location, the camera or microphone may ask for permission. The assigned provider may receive the service address and location needed for a booking. Map features may send map requests to OpenFreeMap. Where offered, the device geocoding service may process a selected location to find an address. Opening directions can pass the selected location to a maps app. Quick Chat uses the selected message, booking reference and time. If private calling is available, microphone access lets the other participant hear you during a call. We may use reviews, security logs and blocking records to investigate abuse.</LegalParagraph>
      <LegalParagraph lang="hi">लॉगिन के लिए हम आपका मोबाइल नंबर और एक बार इस्तेमाल होने वाला कोड (OTP) लेते हैं। सेवा और सहायता के लिए प्रोफ़ाइल, सहेजे पते, सेवा का स्थान, फ़ोटो, संदेश और अनुरोध इस्तेमाल होते हैं। सेवा के लिए ग्राहक और नियुक्त प्रदाता के साथ बुकिंग के विवरण साझा किए जाते हैं। सूचनाएँ भेजने और उनका प्रबंधन करने के लिए डिवाइस टोकन और सूचना पढ़े जाने की स्थिति इस्तेमाल होती है। कुछ सुविधाएँ लोकेशन, कैमरे या माइक्रोफ़ोन की अनुमति माँग सकती हैं। नियुक्त प्रदाता को बुकिंग के लिए ज़रूरी सेवा पता और स्थान मिल सकते हैं। नक्शे के लिए OpenFreeMap को अनुरोध भेजे जा सकते हैं। उपलब्ध होने पर डिवाइस की जियोकोडिंग सेवा पता खोजने के लिए चुने गए स्थान का उपयोग कर सकती है। दिशा देखने पर चुना हुआ स्थान नक्शे के ऐप को मिल सकता है। क्विक चैट में चुना संदेश, बुकिंग संदर्भ और समय इस्तेमाल होते हैं। निजी कॉल उपलब्ध होने पर माइक्रोफ़ोन की अनुमति से कॉल के दौरान दूसरे पक्ष को आपकी आवाज़ सुनाई देती है। दुरुपयोग की जाँच में समीक्षा, सुरक्षा लॉग और ब्लॉक करने के रिकॉर्ड काम आ सकते हैं।</LegalParagraph>
    </>,
  },
  {
    title: "Provider verification",
    hindiTitle: "सेवा प्रदाता का सत्यापन",
    children: <>
      <LegalParagraph>Provider name and date of birth help check identity and age. The updated KYC form uses the PAN number and PAN-registered name for identity and applicable tax checks. It does not require a PAN photo. Older versions may request one and earlier records may remain. Both sides of the Voter ID support identity and document-address checks. The current residential address may match that address or differ. A separate permanent address is not required. The profile photo helps identify the provider. The holder name, account number and IFSC help match the bank account and route authorized settlements if enabled. Live payouts are not available. Required consent covers the stated checks. Certificates are optional. We do not request Aadhaar or VID. Older identity records may remain under the retention policy. Any historical masked Aadhaar record is excluded from these checks. Our policy requires encrypted storage of identity documents and bank details and limits review to authorized personnel. Where enabled, an authorized Admin may review a complete application manually. This is not a government database check. Completion does not guarantee approval. Automatic KYC and external facial checks are off. External facial processing would require separate notice and explicit consent. Our policy limits review of full PAN and bank account numbers to authorized, time-limited and audited verification of the relevant pending application. Do not share these details through support messages. Do not email documents.</LegalParagraph>
      <LegalParagraph lang="hi">प्रदाता के नाम और जन्मतिथि से पहचान व आयु की जाँच में मदद मिलती है। नए KYC फ़ॉर्म में पहचान और लागू कर संबंधी जाँच के लिए PAN नंबर और PAN पर दर्ज नाम लिया जाता है। PAN की फ़ोटो ज़रूरी नहीं है। पुराने संस्करण में फ़ोटो माँगी गई हो सकती है और पुराने रिकॉर्ड रह सकते हैं। मतदाता पहचान पत्र के दोनों ओर की तस्वीरें पहचान व दस्तावेज़ के पते की जाँच में सहायक हैं। वर्तमान निवास का पता उससे मिल सकता है या अलग हो सकता है। अलग स्थायी पता अनिवार्य नहीं है। प्रोफ़ाइल फ़ोटो प्रदाता की पहचान में मदद करती है। खाताधारक का नाम, खाता नंबर और IFSC खाते के मिलान और सुविधा चालू होने पर अधिकृत निपटान के लिए हैं। अभी वास्तविक बैंक भुगतान उपलब्ध नहीं है। बताई गई जाँच के लिए आवश्यक सहमति ली जाती है। प्रमाणपत्र वैकल्पिक हैं। आधार या VID नहीं माँगा जाता। पुराने पहचान रिकॉर्ड प्रतिधारण नीति के अनुसार रखे जा सकते हैं। पुराने मास्क किए गए आधार रिकॉर्ड इस जाँच में इस्तेमाल नहीं होते। हमारी नीति में पहचान दस्तावेज़ों और बैंक विवरण का एन्क्रिप्टेड भंडारण आवश्यक है। केवल अधिकृत कर्मी समीक्षा कर सकते हैं। सुविधा सक्रिय होने पर अधिकृत Admin पूरे आवेदन की मैनुअल समीक्षा कर सकता है। यह सरकारी डेटाबेस से सत्यापन नहीं है। आवेदन पूरा होने पर भी मंज़ूरी लंबित रह सकती है। स्वचालित KYC और बाहरी चेहरा जाँच बंद हैं। बाहरी चेहरा जाँच के लिए अलग सूचना और स्पष्ट सहमति आवश्यक होगी। हमारी नीति के अनुसार पूरे PAN और बैंक खाता नंबर की समीक्षा केवल संबंधित लंबित आवेदन की अधिकृत, समय-सीमित और ऑडिट में दर्ज जाँच में होनी चाहिए। सहायता संदेशों में ये विवरण न भेजें। दस्तावेज़ ईमेल न करें।</LegalParagraph>
    </>,
  },
  {
    title: "Payments and service providers",
    hindiTitle: "भुगतान और सेवा साझेदार",
    children: <>
      <LegalParagraph>We use MSG91 for SMS verification, Firebase Cloud Messaging for notifications, and AWS and Supabase for hosting and data services. If in-app checkout is enabled, Razorpay may receive contact details, order references and device or checkout activity data to process and protect payments. We use transaction references to reconcile payments and refunds. We may disclose necessary information to resolve disputes or safety issues or when required by law. Live payments are currently disabled. We do not authorize cash or personal UPI transfers.</LegalParagraph>
      <LegalParagraph lang="hi">हम SMS सत्यापन के लिए MSG91, सूचनाओं के लिए Firebase Cloud Messaging और होस्टिंग व डेटा सेवाओं के लिए AWS व Supabase का इस्तेमाल करते हैं। ऐप में भुगतान सुविधा चालू होने पर भुगतान की प्रक्रिया और सुरक्षा के लिए Razorpay को संपर्क विवरण, ऑर्डर संदर्भ, डिवाइस या चेकआउट गतिविधि से जुड़ी जानकारी मिल सकती है। भुगतान व रिफंड के मिलान में लेन-देन के संदर्भ इस्तेमाल होते हैं। विवाद, सुरक्षा समस्या या कानूनी आवश्यकता होने पर ज़रूरी जानकारी साझा की जा सकती है। वास्तविक भुगतान अभी बंद हैं। नकद या निजी UPI पर भुगतान अधिकृत नहीं है।</LegalParagraph>
    </>,
  },
  {
    title: "Privacy requests and retention",
    hindiTitle: "गोपनीयता अनुरोध और डेटा रखने की अवधि",
    children: <>
      <LegalParagraph>For access, correction, withdrawal of consent or a privacy complaint, contact the officer below. Include only what is needed to explain your request. If a required check cannot be completed after withdrawal, the related service may be unavailable. Use the account deletion portal to request deletion. See the retention policy for periods and exceptions. Never email identity documents, bank details or OTPs.<br /><strong>Grievance Officer</strong> — Dr. Arvind Kumar Tandon, Proprietor &amp; Grievance Officer, Abhiraj Digital Innovation. D-07, Laxman Vihar Colony, Lavan Road, Baloda Bazar, Chhattisgarh, India. <a href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a></LegalParagraph>
      <LegalParagraph lang="hi">जानकारी देखने या सुधारने, सहमति वापस लेने या निजता संबंधी शिकायत के लिए नीचे दिए अधिकारी से संपर्क करें। केवल अनुरोध समझाने के लिए ज़रूरी जानकारी भेजें। सहमति वापस लेने पर आवश्यक जाँच पूरी न हो सके तो संबंधित सेवा उपलब्ध नहीं हो सकती। खाता हटाने का अनुरोध पोर्टल से करें। अवधि और अपवादों के लिए डेटा रखने की नीति देखें। पहचान दस्तावेज़, बैंक विवरण या OTP ईमेल न करें।<br /><strong>शिकायत अधिकारी</strong> — डॉ. अरविंद कुमार टंडन, प्रोप्राइटर एवं शिकायत अधिकारी, अभिराज डिजिटल इनोवेशन। डी-07, लक्ष्मण विहार कॉलोनी, लवन रोड, बलौदा बाज़ार, छत्तीसगढ़, भारत। <a href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a></LegalParagraph>
    </>,
  },
];

export default function PolicyPage() {
  return <GharMitraLegalLayout eyebrow="PRIVACY POLICY" title="Privacy Policy" hindiTitle="गोपनीयता नीति" description="Information about how GharMitra uses account, booking and provider information." sections={sections} />;
}
