import type { Metadata } from "next";
import { unlistedPageSeo } from "@/lib/seo";
import { GharMitraLegalLayout, LegalList, LegalParagraph, type LegalSection } from "@/components/gharmitra/GharMitraLegalLayout";

export const metadata: Metadata = {
  // The root layout's title template already appends " | Abhiraj Digital Innovation".
  title: "GharMitra Terms Draft",
  description: "Bilingual draft terms and conditions for the planned GharMitra home services marketplace.",
  ...unlistedPageSeo("/gharmitra/terms", { title: "GharMitra Terms Draft | GharMitra (घर मित्र)", description: "Bilingual draft terms and conditions for the planned GharMitra home services marketplace." }),
};

const sections: LegalSection[] = [
  {
    title: "1. Draft status and platform role",
    hindiTitle: "1. मसौदा स्थिति और प्लेटफ़ॉर्म की भूमिका",
    children: <>
      <LegalParagraph>These terms are a working draft for GharMitra, an upcoming home services marketplace. The current website is informational. Before launch, the owner must confirm the app flow, provider agreements, payment process, service categories, and consumer-facing notices.</LegalParagraph>
      <LegalParagraph>ये शर्तें GharMitra के लिए कार्यशील मसौदा हैं, जो आगामी होम सर्विसेज़ मार्केटप्लेस है। वर्तमान वेबसाइट जानकारीपरक है। लॉन्च से पहले स्वामी को ऐप प्रक्रिया, प्रदाता समझौते, भुगतान प्रक्रिया, सेवा श्रेणियों और उपभोक्ता सूचनाओं की पुष्टि करनी होगी।</LegalParagraph>
    </>,
  },
  {
    title: "2. Independent service providers",
    hindiTitle: "2. स्वतंत्र सेवा प्रदाता",
    children: <>
      <LegalParagraph>Service providers are independent persons or businesses responsible for their qualifications, licenses where applicable, tools, conduct, workmanship, taxes, and compliance with applicable law. GharMitra should not describe a provider as an employee, agent, or guaranteed professional unless that relationship has been separately confirmed.</LegalParagraph>
      <LegalParagraph>सेवा प्रदाता स्वतंत्र व्यक्ति या व्यवसाय हैं और अपनी योग्यता, लागू लाइसेंस, उपकरण, आचरण, कार्य गुणवत्ता, करों और कानून के अनुपालन के लिए जिम्मेदार हैं। अलग से पुष्टि के बिना GharMitra किसी प्रदाता को कर्मचारी, एजेंट या गारंटीकृत पेशेवर के रूप में प्रस्तुत नहीं करेगा।</LegalParagraph>
    </>,
  },
  {
    title: "3. Estimates, charges, and commission",
    hindiTitle: "3. अनुमान, शुल्क और कमीशन",
    children: <>
      <LegalList items={[
        <>Independent providers set their own home visit and labour charges. / स्वतंत्र सेवा प्रदाता घर आने और श्रम का शुल्क स्वयं तय करते हैं।</>,
        <>Under the GharMitra pricing policy, the platform commission is 10% on visit and labour charges only, and 0% on materials and pickup or drop-off charges. / GharMitra की मूल्य नीति के तहत प्लेटफ़ॉर्म का कमीशन केवल विज़िट और श्रम शुल्क पर 10% है। सामग्री और पिकअप या ड्रॉप-ऑफ शुल्क पर कमीशन 0% है।</>,
        <>In the planned workflow, the customer reviews an itemized estimate and approves the scope and amount before work begins. Any change to the scope or price requires customer approval before the affected work proceeds. / नियोजित प्रक्रिया में ग्राहक मदवार अनुमान देखकर काम शुरू होने से पहले कार्य के दायरे और राशि को मंज़ूरी देता है। दायरे या कीमत में बदलाव होने पर संबंधित काम आगे बढ़ाने से पहले ग्राहक की मंज़ूरी आवश्यक है।</>,
      ]} />
      <LegalParagraph>Owner review is pending for how the app calculates and displays these charges and how they appear in invoices and provider settlements.</LegalParagraph>
      <LegalParagraph>ऐप में शुल्क की गणना और प्रदर्शन तथा बिल और प्रदाता भुगतान निपटान में इन शुल्कों के विवरण पर स्वामी की समीक्षा लंबित है।</LegalParagraph>
    </>,
  },
  {
    title: "4. In-app payments and service confirmation",
    hindiTitle: "4. इन-ऐप भुगतान और सेवा पुष्टि",
    children: <>
      <LegalParagraph>Razorpay checkout inside the GharMitra app is the planned authorized payment channel. Once enabled, use the checkout opened from your booking and review the amount before authorizing payment. Avoid payment links, QR codes or transfer requests sent separately by providers. GharMitra checkout and payment confirmation have yet to be verified.</LegalParagraph>
      <LegalParagraph>GharMitra ऐप में Razorpay चेकआउट नियोजित अधिकृत भुगतान माध्यम है। सुविधा चालू होने पर अपनी बुकिंग से चेकआउट खोलें और भुगतान की मंज़ूरी देने से पहले राशि जाँचें। प्रदाता द्वारा अलग से भेजे गए भुगतान लिंक, QR कोड या पैसे भेजने के अनुरोध का उपयोग न करें। GharMitra के चेकआउट और भुगतान पुष्टि की प्रक्रिया का सत्यापन बाकी है।</LegalParagraph>
      <LegalParagraph>The planned arrival OTP confirms the provider has reached the service location. The separate work completion OTP records the customer’s acknowledgment after they check the completed work. Use each code only at its intended step in the booking. The app’s OTP behavior remains subject to owner verification.</LegalParagraph>
      <LegalParagraph>नियोजित आगमन OTP सेवा प्रदाता के सेवा स्थल पर पहुँचने की पुष्टि करता है। अलग कार्य-समापन OTP काम की जाँच के बाद ग्राहक की पुष्टि दर्ज करता है। हर कोड का उपयोग केवल बुकिंग के संबंधित चरण में करें। ऐप में OTP की वास्तविक प्रक्रिया की पुष्टि स्वामी द्वारा की जानी बाकी है।</LegalParagraph>
    </>,
  },
  {
    title: "5. Cancellation, refunds, and complaints",
    hindiTitle: "5. रद्दीकरण, रिफंड और शिकायतें",
    children: <>
      <LegalParagraph>The planned booking flow will disclose cancellation and rescheduling rules, refund eligibility and any applicable fees before booking confirmation. Cancelling a booking does not itself confirm a refund. The owner still needs to verify the cancellation rules, deductions, refund request and processing steps, and timelines before launch.</LegalParagraph>
      <LegalParagraph>नियोजित बुकिंग प्रक्रिया में पुष्टि से पहले रद्दीकरण और समय बदलने के नियम, रिफंड पात्रता और लागू शुल्क बताए जाएँगे। बुकिंग रद्द होने भर से रिफंड की पुष्टि नहीं होती। लॉन्च से पहले स्वामी को रद्दीकरण नियम, कटौती, रिफंड अनुरोध और उसे पूरा करने के चरण तथा समय-सीमा की पुष्टि करनी है।</LegalParagraph>
      <LegalParagraph>Customers and providers may raise complaints through the in-app support flow if implemented, or by contacting <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a>. Complaints should include the booking reference and relevant facts.</LegalParagraph>
      <LegalParagraph>ग्राहक और प्रदाता, यदि उपलब्ध हो, तो इन-ऐप सहायता प्रक्रिया के माध्यम से या <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a> पर शिकायत कर सकते हैं। शिकायत में बुकिंग संदर्भ और संबंधित तथ्य शामिल करें।</LegalParagraph>
    </>,
  },
  {
    title: "6. Consumer rights and lawful use",
    hindiTitle: "6. उपभोक्ता अधिकार और वैध उपयोग",
    children: <>
      <LegalParagraph>Nothing in these draft terms is intended to remove or limit rights that cannot lawfully be excluded, including applicable consumer protection, privacy, payment, tax, and other statutory rights. Users must provide accurate information, use authorized payment channels, respect providers and customers, and comply with applicable law.</LegalParagraph>
      <LegalParagraph>इन मसौदा शर्तों का उद्देश्य उन अधिकारों को हटाना या सीमित करना नहीं है जिन्हें कानूनन बाहर नहीं किया जा सकता, जिनमें लागू उपभोक्ता संरक्षण, गोपनीयता, भुगतान, कर और अन्य वैधानिक अधिकार शामिल हैं। उपयोगकर्ताओं को सही जानकारी देनी चाहिए, अधिकृत भुगतान चैनल का उपयोग करना चाहिए, प्रदाताओं और ग्राहकों का सम्मान करना चाहिए और लागू कानून का पालन करना चाहिए।</LegalParagraph>
    </>,
  },
];

export default function GharMitraTermsPage() {
  return <GharMitraLegalLayout eyebrow="TERMS & CONDITIONS" title="Terms & Conditions" hindiTitle="नियम और शर्तें" description="Bilingual working draft for customers and independent service providers using the planned GharMitra marketplace." sections={sections} />;
}
