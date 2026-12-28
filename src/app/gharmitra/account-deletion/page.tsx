import type { Metadata } from "next";
import { GharMitraLegalLayout, LegalParagraph, type LegalSection } from "@/components/gharmitra/GharMitraLegalLayout";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Account Deletion Policy | GharMitra",
  description: "Request deletion of a customer or independent provider account.",
  alternates: { canonical: `${SITE_URL}/gharmitra/account-deletion` },
};

const sections: LegalSection[] = [
  {
    title: "Request account deletion",
    hindiTitle: "खाता हटाने का अनुरोध",
    children: <>
      <LegalParagraph><a href="https://api.gharmitra.abhirajdigitalinnovation.com/account/delete/" className="font-semibold text-emerald-300 underline">Open the deletion portal <span lang="hi">/ खाता हटाने का पोर्टल खोलें</span></a></LegalParagraph>
      <LegalParagraph>Use Delete Account in the Customer profile or the Service Provider portal in the app. This opens the deletion portal for the selected role. To request deletion without reinstalling the app, open the deletion portal. Choose Customer or Service Provider and use the mobile number registered for that role. Follow the OTP prompts and confirm the account you want to delete. Submitting a request does not confirm deletion. If you cannot use the portal, contact us using the email below. Never email an OTP.</LegalParagraph>
      <LegalParagraph lang="hi">ऐप में ग्राहक की प्रोफ़ाइल या सेवा प्रदाता के पोर्टल में खाता हटाएँ चुनें। इससे चुनी हुई भूमिका के लिए खाता हटाने का पोर्टल खुलता है। ऐप दोबारा इंस्टॉल किए बिना खाता हटाने का अनुरोध करने के लिए पोर्टल खोलें। ग्राहक या सेवा प्रदाता चुनें और उस भूमिका का पंजीकृत मोबाइल नंबर इस्तेमाल करें। OTP के निर्देशों का पालन करें और जिस खाते को हटाना है उसकी पुष्टि करें। अनुरोध भेजने से खाता हटने की पुष्टि नहीं होती। पोर्टल इस्तेमाल न कर सकें तो नीचे दिए ईमेल पर संपर्क करें। OTP ईमेल से कभी न भेजें।</LegalParagraph>
    </>,
  },
  {
    title: "What can delay a request",
    hindiTitle: "अनुरोध में देरी के कारण",
    children: <>
      <LegalParagraph>Open bookings, complaints, disputes, refunds or settlements may delay account closure. Ask support about any outstanding steps. Limited transaction, security and dispute records may be kept for legal obligations or unresolved claims as described in the retention policy. Signing out, uninstalling the app or leaving it unused does not request deletion. When a verified request is fulfilled, our policy requires removal of associated data no longer needed, including profile details, addresses and uploaded images, subject to the exceptions above. Only necessary records may remain for accounting, unresolved disputes, fraud prevention, security or legal duties. Limited restriction records may help prevent misuse. Retained records must not restore access to a deleted account. Low booking volume, inactivity and unfinished KYC alone do not trigger automatic account deletion.</LegalParagraph>
      <LegalParagraph lang="hi">खुली बुकिंग, शिकायत, विवाद, रिफंड या निपटान के कारण खाता बंद होने में समय लग सकता है। बचे हुए कदमों के लिए सहायता लें। डेटा रखने की नीति के अनुसार कानूनी दायित्वों या अनसुलझे दावों के लिए लेन-देन, सुरक्षा और विवाद के सीमित रिकॉर्ड रखे जा सकते हैं। लॉगआउट, ऐप हटाने या इस्तेमाल बंद करने से खाता हटाने का अनुरोध दर्ज नहीं होता। सत्यापित अनुरोध पूरा करते समय हमारी नीति के अनुसार ऊपर दिए अपवादों के अधीन अनावश्यक प्रोफ़ाइल विवरण, पते और अपलोड की गई तस्वीरों सहित संबंधित डेटा हटाना ज़रूरी है। केवल लेखांकन, लंबित विवाद, धोखाधड़ी की रोकथाम, सुरक्षा या कानूनी दायित्वों के लिए आवश्यक रिकॉर्ड रखे जा सकते हैं। सीमित प्रतिबंध रिकॉर्ड दुरुपयोग रोकने में सहायक हो सकते हैं। रखे गए रिकॉर्ड से हटाए खाते की पहुँच वापस नहीं मिलनी चाहिए। कम बुकिंग, निष्क्रियता या अधूरी KYC के कारण अपने आप खाता नहीं हटता।</LegalParagraph>
    </>,
  },
];

export default function PolicyPage() {
  return <GharMitraLegalLayout eyebrow="ACCOUNT DELETION" title="Account Deletion Policy" hindiTitle="खाता हटाने की नीति" description="Request deletion of a customer or independent provider account." sections={sections} />;
}
