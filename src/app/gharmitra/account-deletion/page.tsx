import type { Metadata } from "next";
import { unlistedPageSeo } from "@/lib/seo";
import { GharMitraLegalLayout, LegalList, LegalParagraph, type LegalSection } from "@/components/gharmitra/GharMitraLegalLayout";

export const metadata: Metadata = {
  // The root layout's title template already appends " | Abhiraj Digital Innovation".
  title: "GharMitra Account Deletion Draft",
  description: "Bilingual draft account deletion guidance for GharMitra customers and independent providers.",
  ...unlistedPageSeo("/gharmitra/account-deletion", { title: "GharMitra Account Deletion Draft | GharMitra (घर मित्र)", description: "Bilingual draft account deletion guidance for GharMitra customers and independent providers." }),
};

const sections: LegalSection[] = [
  {
    title: "1. Draft status",
    hindiTitle: "1. मसौदा स्थिति",
    children: <>
      <LegalParagraph>This is draft guidance for customer and independent provider account deletion. The current website does not verify that a self-service deletion control or a specific automated deletion workflow is live. Do not treat this page as confirmation of an implemented in-app feature.</LegalParagraph>
      <LegalParagraph>यह ग्राहक और स्वतंत्र प्रदाता खाते हटाने के लिए मसौदा मार्गदर्शन है। वर्तमान वेबसाइट यह सत्यापित नहीं करती कि सेल्फ-सर्विस डिलीशन नियंत्रण या स्वचालित हटाने की प्रक्रिया लाइव है। इस पृष्ठ को लागू इन-ऐप सुविधा की पुष्टि न माना जाए।</LegalParagraph>
    </>,
  },
  {
    title: "2. How to request deletion",
    hindiTitle: "2. हटाने का अनुरोध कैसे करें",
    children: <>
      <LegalList items={[
        <>Email <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a> with the subject “GharMitra account deletion request”. / विषय “GharMitra account deletion request” के साथ <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a> पर ईमेल करें।</>,
        <>State whether you are a customer or provider and identify the account using the registered mobile number or email. / बताएं कि आप ग्राहक हैं या प्रदाता और पंजीकृत मोबाइल नंबर या ईमेल से खाते की पहचान करें।</>,
        <>Use email for the initial request only. Never email passwords, OTPs, full PAN, Aadhaar numbers or copies, bank details, or other identity documents. / ईमेल का उपयोग केवल शुरुआती अनुरोध के लिए करें। पासवर्ड, OTP, पूरा PAN, आधार नंबर या उसकी प्रति, बैंक विवरण या अन्य पहचान दस्तावेज़ कभी ईमेल से न भेजें।</>,
      ]} />
      <LegalParagraph>The support address is a point of contact. Account ownership checks and a separate verified channel for any required identity documents remain subject to owner confirmation. An email request alone does not complete deletion.</LegalParagraph>
      <LegalParagraph>सहायता ईमेल संपर्क का माध्यम है। खाते के स्वामित्व की जाँच और आवश्यक पहचान दस्तावेज़ों के लिए अलग सत्यापित माध्यम की पुष्टि स्वामी द्वारा की जानी बाकी है। केवल ईमेल भेजने से खाता नहीं हटता।</LegalParagraph>
    </>,
  },
  {
    title: "3. Pending bookings and settlements",
    hindiTitle: "3. लंबित बुकिंग और भुगतान निपटान",
    children: <>
      <LegalParagraph>An account may not be immediately eligible for completion if it has an active booking, an unresolved complaint, a pending refund, a payment reversal, provider settlement, tax record, or another open obligation. The request should be acknowledged and the user should be told what, if anything, must be completed first.</LegalParagraph>
      <LegalParagraph>यदि सक्रिय बुकिंग, अनसुलझी शिकायत, लंबित रिफंड, भुगतान रिवर्सल, प्रदाता भुगतान निपटान, कर रिकॉर्ड या अन्य खुला दायित्व हो तो खाता तुरंत हटाने के लिए पात्र नहीं हो सकता। अनुरोध स्वीकार कर उपयोगकर्ता को बताया जाना चाहिए कि पहले क्या पूरा करना आवश्यक है।</LegalParagraph>
    </>,
  },
  {
    title: "4. What deletion may cover",
    hindiTitle: "4. हटाने में क्या शामिल हो सकता है",
    children: <>
      <LegalParagraph>Subject to the confirmed system design, deletion may disable access and remove or anonymize profile information, photos, saved addresses, and other account data that is no longer needed. This draft does not promise a specific deletion method, completion time, or irreversible erasure until those details are verified.</LegalParagraph>
      <LegalParagraph>पुष्टि किए गए सिस्टम डिज़ाइन के अधीन, हटाने में एक्सेस बंद करना और प्रोफ़ाइल जानकारी, फोटो, सहेजे गए पते तथा अन्य अनावश्यक खाते के डेटा को हटाना या अनाम करना शामिल हो सकता है। विवरण सत्यापित होने तक यह मसौदा किसी विशेष विधि, समय या अपरिवर्तनीय मिटाने का वादा नहीं करता।</LegalParagraph>
    </>,
  },
  {
    title: "5. Records that may need to remain",
    hindiTitle: "5. ऐसे रिकॉर्ड जिन्हें रखना पड़ सकता है",
    children: <>
      <LegalParagraph>Some transaction, payment, tax, fraud-prevention, dispute, consent, or legal-compliance records may need to be retained where required by applicable law or necessary to establish, exercise, or defend legal rights. Any retained record should be limited to the lawful purpose and protected according to the confirmed system controls.</LegalParagraph>
      <LegalParagraph>लागू कानून या कानूनी अधिकार स्थापित करने, उपयोग करने या बचाव के लिए कुछ लेन-देन, भुगतान, कर, धोखाधड़ी-रोकथाम, विवाद, सहमति या अनुपालन रिकॉर्ड रखना आवश्यक हो सकता है। रखे गए रिकॉर्ड को वैध उद्देश्य तक सीमित और पुष्टि किए गए सिस्टम नियंत्रणों के अनुसार सुरक्षित रखा जाना चाहिए।</LegalParagraph>
    </>,
  },
  {
    title: "6. Support and grievance contact",
    hindiTitle: "6. सहायता और शिकायत संपर्क",
    children: <>
      <LegalParagraph>For account deletion support or a grievance, contact <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a>. The owner should publish the final verification method, scope, exceptions, and confirmation process before relying on this page in production.</LegalParagraph>
      <LegalParagraph>खाता हटाने की सहायता या शिकायत के लिए <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a> पर संपर्क करें। उत्पादन में इस पृष्ठ पर निर्भर करने से पहले स्वामी को अंतिम सत्यापन विधि, दायरा, अपवाद और पुष्टि प्रक्रिया प्रकाशित करनी चाहिए।</LegalParagraph>
    </>,
  },
];

export default function GharMitraAccountDeletionPage() {
  return <GharMitraLegalLayout eyebrow="ACCOUNT DELETION" title="Account Deletion" hindiTitle="खाता हटाना" description="Bilingual working draft explaining how customers and independent providers may request account deletion after the actual GharMitra process is confirmed." sections={sections} />;
}
