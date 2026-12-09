# MUSE Motion Assets and Demos

এই folder-এ অনুমোদিত reusable motion asset রাখো: Lottie `.json`, licensed motion clip, বা অন্য imported motion graphic। প্রতিটি বাইরের asset-এর উৎস ও license `../licenses.md`-এ নথিবদ্ধ করো।

## Remotion motion components

এই package-এর editable, code-based Motion component ও Agent demo shared Remotion Studio project-এ আছে:

- Components: `../animations/transition/remotion-studio/src/motions/`
- Named previews: `../animations/transition/remotion-studio/src/motion-demos/`
- All-motion showcase: `../animations/transition/remotion-studio/src/AllMotionsDemo.tsx` (`AllMotions30s` composition)

Agent-রা `src/motions/README.md` ও `src/motion-demos/README.md` পড়ে named component reuse করবে। `assets/motion/`-এ source `.tsx` copy করে duplicate বানাবে না।

MapLibre demo-র জন্য `MapLibreRouteMotion` ব্যবহার করা যায়; `maplibre-gl` ও `@turf/turf` Remotion preview project-এ exact version-এ pinned। MapLibre basemap tiles অনলাইন উৎস থেকে আসে—provider terms ও attribution যাচাই না করে Final video-তে ব্যবহার করবে না।
