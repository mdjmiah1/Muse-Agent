# ManimCE 0.22.x — Quick Copy-Paste Recipes (MUSE LaTeX-Free)

সব রেসিপি Windows-এ LaTeX ছাড়াই চলে (`#081626` ব্যাকগ্রাউন্ড ও `y ∈ [-2.0, +2.2]` Remotion Hybrid safe-zone)। পূর্ণ রানেবল ফাইলগুলো `assets/templates/manim/` ও `assets/templates/manim/examples/`-এ আছে।

---

## ১. Axes + Curve + Live `ValueTracker` (`always_redraw`)
```python
axes = Axes(x_range=[0, 5, 1], y_range=[0, 6, 1], x_length=8.2, y_length=4.4).shift(UP * 0.05)
curve = axes.plot(lambda x: 0.25 * x * x + 0.5, x_range=[0.2, 4.5], color="#38CEF5", stroke_width=5)
dx = ValueTracker(0.75)
rects = always_redraw(lambda: axes.get_riemann_rectangles(
    curve, x_range=[1, 4], dx=dx.get_value(), input_sample_type="center", color=("#38CEF5", "#3BE39A")
))
self.play(Create(axes), Create(curve))
self.play(FadeIn(rects))
self.play(dx.animate.set_value(0.05), run_time=2.0, rate_func=smooth)
```

## ২. Step-by-Step Equation Transform (LaTeX ছাড়া)
```python
s1 = Text("2x + 6 = 14", font="Arial", font_size=54, color="#FFFFFF", weight=BOLD).shift(UP * 1.2)
s2 = Text("2x = 8", font="Arial", font_size=54, color="#FFE08A", weight=BOLD)
s3 = Text("x = 4", font="Arial", font_size=60, color="#3BE39A", weight=BOLD).shift(DOWN * 1.2)
self.play(Write(s1))
self.play(TransformFromCopy(s1, s2))
self.play(TransformFromCopy(s2, s3))
self.play(Create(SurroundingRectangle(s3, color="#3BE39A", buff=0.2, corner_radius=0.14)))
```

## ৩. Visual Block Fusion (`ReplacementTransform` — হাতে রেখে যোগ)
```python
ten_cubes = VGroup(*[RoundedRectangle(width=0.28, height=0.28, corner_radius=0.05, fill_color="#F7B733", fill_opacity=0.95) for _ in range(10)]).arrange_in_grid(2, 5, buff=0.08)
ten_rod = RoundedRectangle(width=0.34, height=1.65, corner_radius=0.07, fill_color="#3BE39A", fill_opacity=0.95)
self.play(FadeIn(ten_cubes))
self.play(ReplacementTransform(ten_cubes, ten_rod))
self.play(ten_rod.animate.shift(LEFT * 2.5))
```

## ৪. 2D Camera Pan & Zoom (`MovingCameraScene`)
```python
class ZoomDemo(MovingCameraScene):
    def construct(self):
        self.camera.background_color = "#081626"
        dot = Dot(RIGHT * 2 + UP * 1, color="#F6C94E", radius=0.15)
        self.add(NumberPlane(), dot)
        self.camera.frame.save_state()
        self.play(self.camera.frame.animate.scale(0.55).move_to(dot), run_time=1.4)
        self.wait(0.6)
        self.play(Restore(self.camera.frame), run_time=1.2)
```

## ৫. 3D Orbit + Fixed-in-Frame Formula (`ThreeDScene`)
```python
class Orbit3D(ThreeDScene):
    def construct(self):
        self.camera.background_color = "#081626"
        self.set_camera_orientation(phi=68 * DEGREES, theta=-42 * DEGREES)
        cyl = Cylinder(radius=1.1, height=2.4, fill_opacity=0.7, fill_color="#38CEF5")
        formula = Text("V = pi * r² * h", font="Arial", font_size=28, color="#3BE39A").to_corner(UR, buff=0.55)
        self.add_fixed_in_frame_mobjects(formula)
        self.play(Create(ThreeDAxes()), Create(cyl), FadeIn(formula))
        self.begin_ambient_camera_rotation(rate=0.35)
        self.wait(3.5)
```

## ৬. Venn Diagram Set Operations (`Intersection`, `Union`, `Difference`)
```python
e1 = Ellipse(width=3.4, height=4.2, color="#38CEF5", fill_opacity=0.4).shift(LEFT * 0.9)
e2 = e1.copy().set_color("#FF6B6B").shift(RIGHT * 1.8)
inter = Intersection(e1, e2, color="#3BE39A", fill_opacity=0.75)
self.play(FadeIn(e1, e2))
self.play(FadeIn(inter))
```
