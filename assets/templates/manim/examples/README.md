# Manim Community Curated Examples (MUSE LaTeX-Free Pack)

[Manim Community Example Gallery](https://docs.manim.community/en/stable/examples.html) (MIT License) থেকে বাছাইকৃত ৮টি শিক্ষামূলক উদাহরণ — সবগুলো LaTeX-মুক্ত (`Text` + Unicode) এবং `#081626` Remotion Hybrid স্টাইলে অভিযোজিত।

| File | Class | বিষয় / ব্যবহার |
|---|---|---|
| `geometry_and_sets.py` | `BooleanOperationsExample` | সেট তত্ত্ব ও ভেন ডায়াগ্রাম (∩, ∪, Δ, \) |
| `geometry_and_sets.py` | `BraceAnnotationExample` | দূরত্ব ও স্থানাঙ্ক জ্যামিতি ব্রেস |
| `geometry_and_sets.py` | `MovingAngleExample` | ঘূর্ণায়মান কোণ (`0° → 135° → 45°`) |
| `plotting_and_calculus.py` | `SinAndCosPlotExample` | `sin(x)` ও `cos(x)` গ্রাফ তুলনা |
| `plotting_and_calculus.py` | `ArgMinExample` | ফাংশনের সর্বনিম্ন মান (`argmin`) খোঁজা |
| `plotting_and_calculus.py` | `GraphAreaPlotExample` | দুটি বক্ররেখার মাঝের ক্ষেত্রফল |
| `vectors_and_3d.py` | `VectorArrowExample` | 2D ভেক্টর যোগ (`u + v`) |
| `vectors_and_3d.py` | `ThreeDSurfacePlotExample` | 3D গাউসিয়ান সারফেস (`ThreeDScene`) |

রেন্ডার উদাহরণ:
```powershell
manim -qh --fps 30 --media_dir "assets\templates\manim\media" "assets\templates\manim\examples\geometry_and_sets.py" BooleanOperationsExample
```
