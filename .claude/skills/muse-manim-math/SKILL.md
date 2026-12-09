---
name: muse-manim-math
description: Manim Community Edition (0.22.x) দিয়ে উচ্চমানের গাণিতিক অ্যানিমেশন (সূত্র রূপান্তর, গ্রাফ, ক্যালকুলাস, ভেক্টর, 3D জ্যামিতি, ভিজ্যুয়াল ব্লক) তৈরি এবং Remotion Hybrid-এ (ManimHybridTemplate) বাংলা HUD ও ভয়েসওভারসহ যুক্ত করা। গণিত বা বৈজ্ঞানিক গ্রাফ/3D Manim দৃশ্য তৈরির সময় ব্যবহার করো।
---

# Manim Math & Hybrid Animation Engine

**অগ্রাধিকার:** `CLAUDE.md` প্রাধান্য পাবে। কোনো Avatar বা Human Presenter নয়। প্রতিটি গাণিতিক রূপান্তর ও ভিজ্যুয়াল অ্যানিমেশন শতভাগ নির্ভুল হতে হবে।

**কখন ব্যবহার করবে:**
- **Class 9–12 গণিত ও পদার্থ:** ক্যালকুলাস (ডেরিভেটিভ, রিম্যান সাম, ইন্টিগ্রাল), ফাংশন গ্রাফ, সমীকরণ রূপান্তর, ভেক্টর, সেট/ভেন ডায়াগ্রাম, ত্রিকোণমিতি ইউনিট সার্কেল এবং 3D জ্যামিতি (`ThreeDScene`)।
- **প্রাথমিক গণিত ভিজ্যুয়াল ব্লক:** দশক-একক ব্লক রূপান্তর (`ReplacementTransform`) ও কলাম গণনা।
- **সাধারণ 2.5D গল্প বা বাংলা হোয়াইটবোর্ডের জন্য:** সরাসরি `muse-25d-explainer` + `kit25d` (`<MathFormula />` KaTeX-সহ) ব্যবহার করো।

---

## ১. ইনস্টল করা ইঞ্জিন ও টেক্সট নীতি (Windows-Safe)

- **ইঞ্জিন:** সবসময় **Manim Community Edition (`manim` 0.22.x)** ব্যবহার করো (`manimgl`/`manimlib` নয়)।
- **LaTeX-সচেতন টেক্সট:** কাজের আগে `pdflatex` আছে কি না নিশ্চিত না হলে `MathTex` ব্যবহার কোরো না। LaTeX ছাড়া Windows-এ `Text(..., font="Arial")` ও Unicode চিহ্ন (`²`, `³`, `√`, `π`, `°`, `∩`, `∪`) ব্যবহার করো।
- **Tofu-Box সতর্কতা:** Arial ফন্টে বিরল Unicode subscript (যেমন `₁`, `₂`) সাদা বক্স দেখাতে পারে—সেগুলোর বদলে ছোট আকারের আলাদা `Text("1")` পজিশন করে বসাও, অথবা চূড়ান্ত বাংলা/জটিল সূত্র Remotion-এর `<MathFormula />` (KaTeX) স্তরে রাখো।
- **বাংলা লেখা:** বাংলা শিরোনাম, ধাপ-নির্দেশক ও সাবটাইটেল Manim-এ না লিখে Remotion-এর `ManimHybridTemplate` (`TitleBadge`, `StepProgressBar`, `Tiro Bangla`) স্তরে বসাও।

---

## ২. MUSE Hybrid লেআউট ও Safe-Zone নিয়ম

Manim ক্লিপ যখন Remotion-এর `ManimHybridTemplate.tsx`-এ বসবে, তখন নিচের নিয়মগুলো বাধ্যতামূলক:
- **ব্যাকগ্রাউন্ড রঙ:** `self.camera.background_color = "#081626"` (Remotion Hybrid ক্যানভাসের সাথে হুবহু ম্যাচ করবে)।
- **উল্লম্ব Safe-Zone:** সব অক্ষ, লেবেল ও টেক্সট `y ∈ [-2.0, +2.2]` এবং `x ∈ [-6.2, +6.2]` এর ভেতরে রাখো, যাতে ওপরের `TitleBadge` ও নিচের `StepProgressBar` কোনো অক্ষ বা সংখ্যা ঢেকে না ফেলে।
- **একক ভিজ্যুয়াল ভাষা:** মূল রেখা `#38CEF5` (Cyan), হাইলাইট `#F6C94E` (Gold), চূড়ান্ত উত্তর `#3BE39A` (Emerald), অক্ষ `#6BA4C9`।

---

## ৩. Mobject, Animation ও Camera সেফটি নিয়ম

1. **সংঘর্ষহীন অ্যানিমেশন:** একই `self.play(...)` কলের ভেতর একই Mobject-এর একই প্রপার্টি দুটি অ্যানিমেশন দিয়ে একসাথে বদলাবে না।
2. **স্থির পরিচয় (Identity):** রূপান্তরের সময় (`TransformFromCopy`, `ReplacementTransform`) রঙ ও অবস্থান ধরে রাখো যাতে শিক্ষার্থী চোখে দেখে বুঝতে পারে কোন পদ কোথায় গেল।
3. **ValueTracker ও `always_redraw`:** চলমান গ্রাফ, ঘূর্ণায়মান কোণ বা রিম্যান আয়তক্ষেত্রের জন্য `ValueTracker` + `always_redraw` ব্যবহার করো। `get_riemann_rectangles`-এ `input_sample_type="center"` (বা `"left"`/`"right"`) ব্যবহার করো (`"mid"` নয়)।
4. **ক্যামেরা নিয়ন্ত্রণ:**
   - 2D প্যান ও জুমের জন্য `MovingCameraScene` (`self.camera.frame.animate.scale(...).move_to(...)`)।
   - 3D জ্যামিতি ও সারফেসের জন্য `ThreeDScene` (`set_camera_orientation`, `begin_ambient_camera_rotation`, এবং ফ্ল্যাট সূত্রের জন্য `add_fixed_in_frame_mobjects`)।

---

## ৪. স্টার্টার টেমপ্লেট, কোড রেসিপি ও কিউরেটেড উদাহরণ

কপি-পেস্ট কোড রেসিপির জন্য এই স্কিলের **`references/recipes.md`** পড়ো। নতুন দৃশ্য লেখার আগে শূন্য থেকে শুরু না করে নিচের পরীক্ষিত ফাইলগুলো থেকে কপি করো:

### স্টার্টার টেমপ্লেট (`assets/templates/manim/`)
- `hybrid_starter_scene.py` (`HybridStarterScene`) — সাধারণ গ্রাফ + Remotion Hybrid স্টার্টার
- `algebra_steps_template.py` (`AlgebraStepsTemplate`) — বীজগণিত সমীকরণ ধাপে ধাপে সমাধান
- `trig_unit_circle_template.py` (`TrigUnitCircleTemplate`) — ত্রিকোণমিতি ইউনিট সার্কেল ও লাইভ `sin(θ)` তরঙ্গ
- `geometry_3d_template.py` (`Geometry3DTemplate`) — `ThreeDScene` 3D সিলিন্ডার ও গোলক
- `calculus_riemann_demo.py` (`CalculusRiemannDemo`) — রিম্যান সাম → নির্দিষ্ট সমাকলন
- `jog_anko_carry_demo.py` (`JogAnkoCarryDemo`) — হাতে রেখে যোগ (দশক-একক ব্লক রূপান্তর)

### কিউরেটেড Example Gallery (`assets/templates/manim/examples/`, MIT License)
- `geometry_and_sets.py`: `BooleanOperationsExample` (ভেন ডায়াগ্রাম ∩, ∪, Δ, \), `BraceAnnotationExample`, `MovingAngleExample`
- `plotting_and_calculus.py`: `SinAndCosPlotExample`, `ArgMinExample`, `GraphAreaPlotExample`
- `vectors_and_3d.py`: `VectorArrowExample`, `ThreeDSurfacePlotExample`

---

## ৫. Draft-First রেন্ডার ও Hybrid ইন্টিগ্রেশন লুপ

1. **সিনট্যাক্স চেক:** আগে `python -m py_compile <file.py>` চালাও।
2. **দ্রুত Draft রেন্ডার (`-ql`):** লেআউট, ওভারল্যাপ ও গ্লিফ দ্রুত যাচাই করতে:
   ```powershell
   manim -ql --media_dir "assets\templates\manim\media" "<path>.py" <SceneClass>
   ```
3. **ফাইনাল 1080p30 রেন্ডার (`-qh --fps 30`):**
   ```powershell
   manim -qh --fps 30 --media_dir "assets\templates\manim\media" "<path>.py" <SceneClass>
   ```
4. **Remotion Hybrid-এ যুক্ত করা:**
   - রেন্ডার করা MP4 ফাইলটি `remotion-studio/public/manim/`-এ কপি করো।
   - `src/kit25d-templates/ManimHybridTemplate.tsx` ব্যবহার করে `<OffthreadVideo src={staticFile('manim/<File>.mp4')} />`-এর ওপরে বাংলা `TitleBadge`, `StepProgressBar` ও `CinemaGrade` বসাও।
   - Remotion Studio-তে (`http://localhost:3000`) খুলে ব্রাউজার বা still দিয়ে চোখে যাচাই না করে QA PASS বলবে না।
