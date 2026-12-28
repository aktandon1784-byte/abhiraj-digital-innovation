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
      <LegalParagraph>Abhiraj Digital Innovation operates GharMitra. This policy covers visitors to the GharMitra website, customers and independent service providers using the app.</LegalParagraph>
      <LegalParagraph lang="hi">GharMitra का संचालन Abhiraj Digital Innovation करता है। यह नीति GharMitra वेबसाइट के आगंतुकों, ऐप इस्तेमाल करने वाले ग्राहकों और स्वतंत्र सेवा प्रदाताओं पर लागू है।</LegalParagraph>
    </>,
  },
  {
    title: "Account and booking information",
    hindiTitle: "खाता और बुकिंग की जानकारी",
    children: <>
      <LegalParagraph>We use your mobile number and a one-time password (OTP) to sign you in. We use profile details, saved addresses, service locations, photos, messages and support requests to arrange work and handle problems. We share booking details with customers and assigned providers to arrange the service. Device tokens and notification read status help us deliver and manage alerts. Features that use location, the camera or microphone may ask for permission.</LegalParagraph>
      <LegalParagraph lang="hi">लॉगिन के लिए हम आपका मोबाइल नंबर और एक बार इस्तेमाल होने वाला कोड (OTP) लेते हैं। सेवा और सहायता के लिए प्रोफ़ाइल, सहेजे पते, सेवा का स्थान, फ़ोटो, संदेश और अनुरोध इस्तेमाल होते हैं। सेवा के लिए ग्राहक और नियुक्त प्रदाता के साथ बुकिंग के विवरण साझा किए जाते हैं। सूचनाएँ भेजने और उनका प्रबंधन करने के लिए डिवाइस टोकन और सूचना पढ़े जाने की स्थिति इस्तेमाल होती है। कुछ सुविधाएँ लोकेशन, कैमरे या माइक्रोफ़ोन की अनुमति माँग सकती हैं।</LegalParagraph>
    </>,
  },
  {
    title: "Provider verification",
    hindiTitle: "सेवा प्रदाता का सत्यापन",
    children: <>
      <LegalParagraph>Depending on the app version, provider checks may require a profile photo, residential address, PAN details, date of birth, both sides of the Voter ID and bank details including the account holder, account number and IFSC. We use these for identity, applicable tax and bank account checks. Our policy requires encrypted storage of identity documents and bank details. Only authorized personnel may review them. Older applications may include earlier identity records. A complete application can remain pending. GharMitra does not automatically approve KYC. Do not send documents by email.</LegalParagraph>
      <LegalParagraph lang="hi">ऐप के संस्करण के अनुसार प्रदाता से प्रोफ़ाइल फ़ोटो, निवास का पता, PAN विवरण, जन्मतिथि, मतदाता पहचान पत्र के दोनों पक्ष और बैंक खाताधारक का नाम, खाता संख्या व IFSC माँगे जा सकते हैं। इनका उपयोग पहचान, लागू कर संबंधी आवश्यकताओं और बैंक खाते की जाँच के लिए होता है। हमारी नीति के अनुसार पहचान दस्तावेज़ और बैंक विवरण एन्क्रिप्ट करके रखना ज़रूरी है। केवल अधिकृत कर्मचारी इनकी समीक्षा कर सकते हैं। पुराने आवेदनों में पहले जमा किए गए पहचान रिकॉर्ड हो सकते हैं। पूरा आवेदन भी लंबित रह सकता है। GharMitra में KYC अपने आप मंज़ूर नहीं होती। दस्तावेज़ ईमेल से न भेजें।</LegalParagraph>
    </>,
  },
  {
    title: "Payments and service providers",
    hindiTitle: "भुगतान और सेवा साझेदार",
    children: <>
      <LegalParagraph>We use MSG91 for SMS verification, Firebase Cloud Messaging for notifications, and AWS and Supabase for hosting and data services. If in-app checkout is enabled, Razorpay may receive contact details, order references and device or checkout activity data to process and protect payments. We use transaction references to reconcile payments and refunds. We may disclose necessary information to resolve disputes or safety issues or when required by law.</LegalParagraph>
      <LegalParagraph lang="hi">हम SMS सत्यापन के लिए MSG91, सूचनाओं के लिए Firebase Cloud Messaging और होस्टिंग व डेटा सेवाओं के लिए AWS व Supabase का इस्तेमाल करते हैं। ऐप में भुगतान सुविधा चालू होने पर भुगतान की प्रक्रिया और सुरक्षा के लिए Razorpay को संपर्क विवरण, ऑर्डर संदर्भ, डिवाइस या चेकआउट गतिविधि से जुड़ी जानकारी मिल सकती है। भुगतान व रिफंड के मिलान में लेन-देन के संदर्भ इस्तेमाल होते हैं। विवाद, सुरक्षा समस्या या कानूनी आवश्यकता होने पर ज़रूरी जानकारी साझा की जा सकती है।</LegalParagraph>
    </>,
  },
  {
    title: "Privacy requests and retention",
    hindiTitle: "गोपनीयता अनुरोध और डेटा रखने की अवधि",
    children: <>
      <LegalParagraph>For access, correction, consent or a grievance, contact the official address below. Account deletion requests use the account-deletion portal. The retention policy describes the periods and exceptions for keeping records. Send only the information needed to explain your request.</LegalParagraph>
      <LegalParagraph lang="hi">जानकारी देखने, सुधारने, सहमति या शिकायत के लिए नीचे दिए आधिकारिक पते का उपयोग करें। खाता हटाने का अनुरोध खाता-विलोपन पोर्टल से भेजें। रिकॉर्ड रखने की अवधि और अपवाद डेटा रखने की नीति में बताए गए हैं। अनुरोध समझाने के लिए केवल आवश्यक जानकारी भेजें।</LegalParagraph>
    </>,
  },
];

export default function PolicyPage() {
  return <GharMitraLegalLayout eyebrow="PRIVACY POLICY" title="Privacy Policy" hindiTitle="गोपनीयता नीति" description="Information about how GharMitra uses account, booking and provider information." sections={sections} />;
}
