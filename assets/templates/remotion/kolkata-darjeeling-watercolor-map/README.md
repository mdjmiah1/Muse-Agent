# Kolkata to Darjeeling Travel Map (Remotion)

Remotion Studio-তে চালানো যায় এমন Bengali travel-map demo এবং পরবর্তী ভিডিওর জন্য একটি starter template.

## Preview

এই workspace-এর shared Remotion project থেকে চালাও:

```powershell
cd "F:\VIDEO PRODUCTION\MUSE_Skills_Package\remotion-studio"
npm run studio
```

Studio sidebar-এ `KolkataDarjeelingMapDemo` বেছে নাও। এটি ১০ সেকেন্ডের composition। `AllMotions30s` showcase-এও demo-টি আছে।

## Source files

- Preview composition: `remotion-studio/src/motion-demos/maps/KolkataDarjeelingMapDemo.tsx`
- Reusable map animation: `remotion-studio/src/motions/MapLibreRouteMotion.tsx`
- Composition registration: `remotion-studio/src/Root.tsx`

এখানে duplicate TSX রাখা হয়নি; Agent-দের একই maintained implementation ব্যবহার করতে এই template নির্দেশনা দেয়। Map motion-এ `routeCoordinates` ও `routeStops` বদলে অন্য corridor দেখানো যায়।

## Before production

- Route points illustrative corridor; যাচাইকৃত road/rail path নয়। নির্দিষ্ট রাস্তা/রেলপথ বোঝালে নির্ভরযোগ্য GeoJSON দিয়ে বদলাও।
- বর্তমানে MapLibre demo basemap preview-এর জন্য। এর tile/style license ও attribution `assets/licenses.md`-এ Unknown; অধিকার যাচাই না হওয়া পর্যন্ত Final render-এ ব্যবহার কোরো না।
- Tiro Bangla font ব্যবহৃত হয়েছে। Font-এর OFL notice `assets/fonts/TiroBangla-OFL.txt`-এ আছে।
- MapLibre preview/render-এ internet এবং WebGL প্রয়োজন।

## Project packages

Shared project-এ exact versions pin করা: Remotion `4.0.546`, React `18.3.1`, `maplibre-gl` `6.19.0`, `@turf/turf` `7.4.0`। আলাদা project বানালে এই package versions-ই ভিত্তি হিসেবে নাও এবং Remotion package-গুলো একই version-এ রাখো।
