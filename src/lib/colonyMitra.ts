/**
 * Colony Mitra (कॉलोनी मित्र) — colony / society management web app.
 *
 * The app itself is a static PWA served from /public/colony-mitra/app.
 * Its backend settings live in /public/colony-mitra/app/config.js.
 */
export const colonyMitra = {
  name: "कॉलोनी मित्र",
  nameEn: "Colony Mitra",
  appUrl: "/colony-mitra/app/index.html",
  demoUrl: "/colony-mitra/demo.html",
  // After building the APK with PWABuilder, upload it as
  // public/colony-mitra/colony-mitra.apk and set this to "/colony-mitra/colony-mitra.apk".
  apkUrl: "",
  // 30-second promo video (16x9) shown on the /colony-mitra page.
  // Upload these files into public/colony-mitra/video/ with exactly these names:
  //   colony-mitra-promo-16x9.mp4   the video (H.264 + AAC)
  //   colony-mitra-promo-hi.vtt     Hindi subtitles (WebVTT; convert an .srt by adding "WEBVTT" on line 1 and using "." instead of "," in times)
  //   colony-mitra-promo-poster.jpg a 1920x1080 still shown before play (optional)
  promoVideo: {
    src: "/colony-mitra/video/colony-mitra-promo-16x9.mp4",
    subtitlesHi: "/colony-mitra/video/colony-mitra-promo-hi.vtt",
    poster: "/colony-mitra/video/colony-mitra-promo-poster.jpg",
  },
  plans: [
    { name: "छोटी कॉलोनी", houses: "50 घर तक", price: "₹999", highlight: false },
    { name: "मध्यम कॉलोनी", houses: "51 – 150 घर", price: "₹1,999", highlight: true },
    { name: "बड़ी कॉलोनी", houses: "151 – 300 घर", price: "₹2,999", highlight: false },
  ],
} as const;
