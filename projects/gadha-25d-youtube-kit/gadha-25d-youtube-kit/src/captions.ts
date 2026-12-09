export type CaptionPart = {
  text: string;
  highlight?: boolean;
};

export type CaptionChunk = {
  startSec: number;
  endSec: number;
  parts: CaptionPart[];
};

export const FULL_CAPTIONS: CaptionChunk[] = [
  { startSec: 0.0, endSec: 3.5, parts: [{ text: "সবাই বলে গাধাটা " }, { text: "চালাক", highlight: true }, { text: " ছিল" }] },
  { startSec: 3.5, endSec: 7.5, parts: [{ text: "যে নদীতে বসে নিজের বোঝা " }, { text: "হালকা করতে", highlight: true }, { text: " শিখে গিয়েছিল" }] },
  { startSec: 7.5, endSec: 12.0, parts: [{ text: "কিন্তু কেউ জিজ্ঞেস করেনি যে বছরের পর বছর " }, { text: "সততা দিয়ে", highlight: true }] },
  { startSec: 12.0, endSec: 16.5, parts: [{ text: "বোঝা বয়ে যাওয়া গাধাটা হঠাৎ এমনটা কেন করতে শুরু করল" }] },
  { startSec: 16.5, endSec: 20.5, parts: [{ text: "বছরের পর বছর সে ব্যবসায়ীর " }, { text: "বোঝা বয়েছিল", highlight: true }] },
  { startSec: 20.5, endSec: 24.5, parts: [{ text: "ব্যবসায়ীর ব্যবসা বাড়তে থাকল, কিন্তু গাধার ভাগে শুধু " }, { text: "বস্তাই বাড়ল", highlight: true }] },
  { startSec: 24.5, endSec: 29.0, parts: [{ text: "কখনো তপ্ত রোদ, কখনো মুষলধারে বৃষ্টি — " }, { text: "বিশ্রামের একটা দিনও নেই", highlight: true }] },
  { startSec: 29.0, endSec: 33.5, parts: [{ text: "সেদিন সকালে ব্যবসায়ী তার পিঠে " }, { text: "লবণের ভারী বস্তা", highlight: true }, { text: " চাপিয়ে দিল" }] },
  { startSec: 33.5, endSec: 38.5, parts: [{ text: "নদী পার হওয়ার সময় ক্লান্তিতে পা টলে উঠল, সে পানিতে " }, { text: "বসে পড়ল", highlight: true }] },
  { startSec: 38.5, endSec: 42.5, parts: [{ text: "যখন উঠল, তখন বোঝা " }, { text: "হালকা হয়ে গেছে", highlight: true }] },
  { startSec: 42.5, endSec: 47.0, parts: [{ text: "প্রথমবারের মতো গন্তব্য একই ছিল, কিন্তু পথটা " }, { text: "সহজ মনে হচ্ছিল", highlight: true }] },
  { startSec: 47.0, endSec: 51.5, parts: [{ text: "পরের দিন সে ইচ্ছাকৃতভাবে নদীতে বসে পড়ল" }] },
  { startSec: 51.5, endSec: 55.5, parts: [{ text: "ব্যবসায়ী বুঝতে পারল যে গাধা " }, { text: "চালাকি করছে", highlight: true }] },
  { startSec: 55.5, endSec: 61.0, parts: [{ text: "কিন্তু ভাবুন তো, যে বিনা অভিযোগে বোঝা বয়েছে, তার হঠাৎ চালাক হওয়ার প্রয়োজন কেন পড়ল?" }] },
  { startSec: 61.0, endSec: 66.5, parts: [{ text: "সে কাজ থেকে পালাতে চায়নি — সে চেয়েছিল মনিব কখনো তার " }, { text: "ক্লান্তিটা বুঝুক", highlight: true }] },
  { startSec: 66.5, endSec: 71.5, parts: [{ text: "পরের দিন ব্যবসায়ী চালাকি করে লবণের পরিবর্তে " }, { text: "তুলা দিল", highlight: true }] },
  { startSec: 71.5, endSec: 76.5, parts: [{ text: "পিঠে হালকা বোঝা অনুভব করে গাধা " }, { text: "খুশি হয়ে গেল", highlight: true }] },
  { startSec: 76.5, endSec: 81.5, parts: [{ text: "তার মনে হলো এত বছর পর মনিবের চোখে তার ক্লান্তি ধরা পড়েছে" }] },
  { startSec: 81.5, endSec: 86.0, parts: [{ text: "কিন্তু সে যখনই নদীতে বসল, তুলা " }, { text: "পানি শুষে নিল", highlight: true }] },
  { startSec: 86.0, endSec: 90.5, parts: [{ text: "চোখের পলকে বোঝা আগের চেয়েও " }, { text: "ভারী হয়ে গেল", highlight: true }] },
  { startSec: 90.5, endSec: 95.5, parts: [{ text: "যে নদী গতকাল স্বস্তি দিয়েছিল, আজ সেখান থেকেই বের হওয়া " }, { text: "কঠিন হয়ে পড়ল", highlight: true }] },
  { startSec: 95.5, endSec: 100.5, parts: [{ text: "কোনোমতে তীরে পৌঁছে আশাভরা চোখে মনিবের দিকে তাকাল" }] },
  { startSec: 100.5, endSec: 105.0, parts: [{ text: "কিন্তু ব্যবসায়ী " }, { text: "হাসছিল", highlight: true }] },
  { startSec: 105.0, endSec: 110.0, parts: [{ text: "তখন সে বুঝল, যাকে সে দয়া ভেবেছিল তা আসলে ছিল তার " }, { text: "শাস্তি", highlight: true }] },
  { startSec: 110.0, endSec: 115.0, parts: [{ text: "ওই দিনের পর গাধা আর কখনো নদীতে বসেনি" }] },
  { startSec: 115.0, endSec: 119.5, parts: [{ text: "বোঝা কমেনি — শুধু " }, { text: "আরামের আশাটা", highlight: true }, { text: " শেষ হয়ে গিয়েছিল" }] },
  { startSec: 119.5, endSec: 124.0, parts: [{ text: "পুরো দুনিয়া ব্যবসায়ীর বুদ্ধিমত্তার প্রশংসা করল, কেউ গাধার " }, { text: "ক্লান্তি দেখল না", highlight: true }] },
  { startSec: 124.0, endSec: 128.5, parts: [{ text: "আমাদের ঘরেও কিছু মানুষ নিঃশব্দে " }, { text: "দায়িত্বের বোঝা", highlight: true }, { text: " বয়ে চলে" }] },
  { startSec: 128.5, endSec: 132.5, parts: [{ text: "আমরা তাদের পরিশ্রমকে কর্তব্য আর ক্লান্তিকে " }, { text: "অজুহাত", highlight: true }, { text: " ভাবি" }] },
  { startSec: 132.5, endSec: 135.0, parts: [{ text: "এমন আরও গল্পের জন্য " }, { text: "সাবস্ক্রাইব করুন", highlight: true }] },
];
