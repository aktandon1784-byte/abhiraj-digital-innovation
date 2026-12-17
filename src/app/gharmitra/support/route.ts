const supportHtml = "<!doctype html>\n<html lang=\"hi\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>घर मित्र सहायता केंद्र | Ghar Mitra Support</title>\n  <style>\n    :root { color-scheme: light; font-family: system-ui, sans-serif; color: #152842; background: #f3f6fb; }\n    body { margin: 0; }\n    main { max-width: 44rem; margin: auto; padding: 1.5rem 1rem; }\n    section { padding: 1.2rem; margin: 1rem 0; background: white; border: 1px solid #dfe7f3; border-radius: .75rem; }\n    h2 { margin-top: 0; font-size: 1.2rem; }\n    p { line-height: 1.55; }\n    a { color: #114a8b; overflow-wrap: anywhere; }\n  </style>\n</head>\n<body>\n  <main>\n    <h1>घर मित्र सहायता केंद्र</h1>\n    <p lang=\"en\">Ghar Mitra Support</p>\n    <section>\n      <h2>बुकिंग, भुगतान और रिफंड</h2>\n      <p>ऐप में प्रोफ़ाइल → सहायता केंद्र खोलें। भुगतान कट गया हो और ऐप में पुष्टि न दिखे, तो भुगतान दोहराने से पहले सहायता केंद्र में बुकिंग क्रमांक के साथ समस्या दर्ज करें।</p>\n      <p lang=\"en\">For booking, payment or refund help, open Profile → Help &amp; Support. If a charge is not reflected, report it with your booking reference before paying again.</p>\n    </section>\n    <section>\n      <h2>ऐप में प्रवेश नहीं हो पा रहा?</h2>\n      <p><a href=\"mailto:abhirajdigitalinnovation@gmail.com\">abhirajdigitalinnovation@gmail.com</a> पर समस्या और उपलब्ध बुकिंग या टिकट क्रमांक लिखें। ईमेल में OTP, पासवर्ड, पूरा मोबाइल नंबर, बैंक या कार्ड विवरण और KYC दस्तावेज़ न भेजें।</p>\n      <p lang=\"en\">Email the support address with a brief description and any booking or ticket reference. Keep OTPs, passwords, full phone numbers, bank or card details, and identity documents out of email.</p>\n    </section>\n    <section>\n      <h2>खाता और गोपनीयता</h2>\n      <ul>\n        <li><a href=\"https://api.gharmitra.abhirajdigitalinnovation.com/account/delete/\">खाता व डेटा हटाने का अनुरोध / Request account and data deletion</a></li>\n        <li><a href=\"https://abhirajdigitalinnovation.com/gharmitra/privacy-policy\">गोपनीयता नीति / Privacy policy</a></li>\n      </ul>\n    </section>\n  </main>\n</body>\n</html>\n";

const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-cache',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
};

export const dynamic = 'force-static';

export function GET() {
  return new Response(supportHtml, { headers });
}

export function HEAD() {
  return new Response(null, { headers });
}
