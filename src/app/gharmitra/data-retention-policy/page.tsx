import type { Metadata } from "next";
import { GharMitraLegalLayout, LegalParagraph, type LegalSection } from "@/components/gharmitra/GharMitraLegalLayout";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Data Retention Policy | GharMitra",
  description: "GharMitra’s retention targets and exceptions.",
  alternates: { canonical: `${SITE_URL}/gharmitra/data-retention-policy` },
};

const sections: LegalSection[] = [
  {
    title: "Retention schedule",
    hindiTitle: "डेटा रखने की समय-सारणी",
    children: <>
      <LegalParagraph>Our retention targets are 90 days from the last edit for incomplete KYC drafts, 30 days after final review and any appeal closes for identity records no longer needed, 90 days after final settlement and chargeback closure for unnecessary payout details, and 365 days after the final KYC decision for limited security audit records. The target for independent encrypted backups is 35 days. We have not verified independent recovery.</LegalParagraph>
      <LegalParagraph lang="hi">अधूरे KYC आवेदन के लिए अंतिम बदलाव से 90 दिन, अनावश्यक पहचान रिकॉर्ड के लिए अंतिम समीक्षा और अपील बंद होने से 30 दिन, अनावश्यक भुगतान विवरण के लिए अंतिम निपटान और भुगतान विवाद बंद होने से 90 दिन और सीमित सुरक्षा ऑडिट रिकॉर्ड के लिए अंतिम KYC निर्णय से 365 दिन का लक्ष्य है। स्वतंत्र एन्क्रिप्टेड बैकअप के लिए 35 दिन का लक्ष्य है। स्वतंत्र रूप से डेटा बहाल करने की सुविधा चालू होने की पुष्टि नहीं हुई है।</LegalParagraph>
    </>,
  },
  {
    title: "Exceptions and account deletion",
    hindiTitle: "अपवाद और खाता हटाना",
    children: <>
      <LegalParagraph>These periods describe policy. They do not promise automatic erasure on a particular day. Open disputes, settlements, statutory obligations and documented legal holds may require retaining limited records longer. A verified account deletion request is handled separately. Accounting records are retained as required by applicable law. The draft period is not an account deletion deadline. Review identity images for removal when the verification, appeal and any required hold end. Backup copies may persist beyond a deletion request. The backup target does not guarantee erasure from every copy on day 35. Retained evidence must stay separate from active account access.</LegalParagraph>
      <LegalParagraph lang="hi">ये अवधि नीति बताती हैं। किसी निश्चित दिन स्वचालित रूप से डेटा मिटाने का वादा नहीं है। खुले विवाद, लंबित निपटान, वैधानिक दायित्व और दर्ज कानूनी रोक के कारण सीमित रिकॉर्ड अधिक समय रखने पड़ सकते हैं। सत्यापित खाता-विलोपन अनुरोध की प्रक्रिया अलग है। लेखांकन रिकॉर्ड लागू कानून के अनुसार रखे जाते हैं। मसौदे की अवधि खाता हटाने की समय-सीमा नहीं है। सत्यापन, अपील और आवश्यक रोक समाप्त होने पर अनावश्यक पहचान तस्वीरें हटाने के लिए समीक्षा करनी चाहिए। अनुरोध के बाद भी बैकअप प्रतियाँ रह सकती हैं। 35 दिन का लक्ष्य हर प्रति से उसी दिन डेटा मिटने की गारंटी नहीं देता। सुरक्षित रखे प्रमाणों से सक्रिय खाते की पहुँच नहीं मिलनी चाहिए।</LegalParagraph>
    </>,
  },
];

export default function PolicyPage() {
  return <GharMitraLegalLayout eyebrow="DATA RETENTION" title="Data Retention Policy" hindiTitle="डेटा रखने की नीति" description="GharMitra’s retention targets and exceptions." sections={sections} />;
}
