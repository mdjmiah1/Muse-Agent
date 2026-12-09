# Map Motion Demos

এই folder-এর প্রতিটি file একটি map-related Studio preview composition। Reusable map animation source `../../motions/`-এ থাকবে; এখানে demo-গুলো শুধু preview/reference।

| File | Studio composition | Use |
|---|---|---|
| `MapRouteDrawDemo.tsx` | `MapRouteDrawDemo` | Schematic route line draw |
| `MapLibreRouteDemo.tsx` | `MapLibreRouteDemo` | Dhaka–Chattogram great-circle route on MapLibre |
| `KolkataDarjeelingMapDemo.tsx` | `KolkataDarjeelingMapDemo` | Illustrative Kolkata–Darjeeling corridor with waypoint labels |
| `WatercolorMapDemo.tsx` | `WatercolorMapDemo` | Cooper Hewitt/Stamen watercolor raster tiles with an animated Kolkata–Darjeeling route |

Composition গুলো parent `src/motion-demos/index.ts` থেকে export হয়ে `src/Root.tsx`-এ register হয়। `MapLibreRouteDemo` ও `KolkataDarjeelingMapDemo` online MapLibre Demo Tiles ব্যবহার করে; license/attribution যাচাই না হওয়া পর্যন্ত map tiles final video-তে ব্যবহার কোরো না।

`WatercolorMapDemo` uses the Cooper Hewitt-hosted Stamen Watercolor tiles. Keep its visible attribution: “Map tiles by Stamen Design, under CC BY 3.0 · Data by OpenStreetMap, under CC BY-SA”. Tile source notes and license are recorded in `assets/licenses.md`.
