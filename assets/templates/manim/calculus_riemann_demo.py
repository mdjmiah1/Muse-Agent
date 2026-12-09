from manim import *


class CalculusRiemannDemo(Scene):
    """
    12-second Manim Community demo: Area under f(x) = 0.25x^2 + 0.5 from x = 1 to 4.
    Exact integral: [x^3 / 12 + 0.5x]_1^4 = (64/12 + 2) - (1/12 + 0.5) = 6.75.
    Uses Unicode Text (no LaTeX required) so it runs out of the box on Windows.
    """

    def construct(self):
        self.camera.background_color = "#081626"

        # 1. Coordinate Axes & Smooth Curve
        axes = Axes(
            x_range=[0, 5.2, 1],
            y_range=[0, 6.2, 1],
            x_length=8.8,
            y_length=5.2,
            axis_config={"color": "#6BA4C9", "stroke_width": 3},
            tips=True,
        ).shift(DOWN * 0.45 + LEFT * 0.6)

        x_label = Text("x", font="Arial", font_size=26, color="#9AD1F5").next_to(axes.x_axis.get_end(), RIGHT, buff=0.15)
        y_label = Text("y", font="Arial", font_size=26, color="#9AD1F5").next_to(axes.y_axis.get_end(), UP, buff=0.15)

        func = lambda x: 0.25 * (x ** 2) + 0.5
        curve = axes.plot(func, x_range=[0.2, 4.6], color="#38CEF5", stroke_width=5)
        curve_label = Text("f(x) = 0.25x² + 0.5", font="Arial", font_size=28, color="#38CEF5").next_to(
            axes.c2p(3.7, func(3.7)), LEFT, buff=0.35
        ).shift(UP * 0.45)

        # Vertical boundary lines at x = 1 and x = 4
        line_a = axes.get_vertical_line(axes.i2gp(1, curve), color="#F6C94E", stroke_width=3)
        line_b = axes.get_vertical_line(axes.i2gp(4, curve), color="#F6C94E", stroke_width=3)
        lbl_a = Text("x = 1", font="Arial", font_size=22, color="#F6C94E").next_to(axes.c2p(1, 0), DOWN, buff=0.22)
        lbl_b = Text("x = 4", font="Arial", font_size=22, color="#F6C94E").next_to(axes.c2p(4, 0), DOWN, buff=0.22)

        self.play(Create(axes), FadeIn(x_label, y_label), run_time=1.2)
        self.play(Create(curve), FadeIn(curve_label, shift=UP * 0.15), run_time=1.4)
        self.play(Create(line_a), Create(line_b), FadeIn(lbl_a, lbl_b), run_time=0.8)

        # 2. Live Riemann Sum Morph via ValueTracker (dx: 0.75 -> 0.05)
        dx_tracker = ValueTracker(0.75)

        rects = always_redraw(
            lambda: axes.get_riemann_rectangles(
                curve,
                x_range=[1, 4],
                dx=dx_tracker.get_value(),
                stroke_width=1.2 if dx_tracker.get_value() > 0.15 else 0.3,
                stroke_color="#081626",
                fill_opacity=0.78,
                color=("#38CEF5", "#3BE39A"),
                input_sample_type="center",
            )
        )

        # Live counter readout on the right side
        readout = always_redraw(
            lambda: VGroup(
                Text(
                    f"n = {max(1, int(round(3.0 / dx_tracker.get_value())))} rectangles",
                    font="Arial",
                    font_size=26,
                    color="#E6F4FF",
                ),
                Text(
                    f"dx = {dx_tracker.get_value():.2f}",
                    font="Arial",
                    font_size=24,
                    color="#9AD1F5",
                ),
            )
            .arrange(DOWN, aligned_edge=LEFT, buff=0.14)
            .to_edge(RIGHT, buff=0.55)
            .shift(UP * 1.4)
        )

        self.play(FadeIn(rects), FadeIn(readout), run_time=1.0)
        self.wait(0.5)

        # Smoothly refine dx: 0.75 -> 0.30 -> 0.12 -> 0.04 (3Blue1Brown-style morph!)
        self.play(dx_tracker.animate.set_value(0.30), run_time=1.4, rate_func=smooth)
        self.wait(0.3)
        self.play(dx_tracker.animate.set_value(0.10), run_time=1.5, rate_func=smooth)
        self.play(dx_tracker.animate.set_value(0.04), run_time=1.4, rate_func=smooth)

        # 3. Exact Integral Result Card
        result_box = RoundedRectangle(
            corner_radius=0.18,
            width=4.3,
            height=1.55,
            color="#3BE39A",
            fill_color="#0D2838",
            fill_opacity=0.92,
            stroke_width=2.5,
        ).to_edge(RIGHT, buff=0.45).shift(DOWN * 0.45)

        result_text = VGroup(
            Text("∫₁⁴ (0.25x² + 0.5) dx", font="Arial", font_size=25, color="#FFFFFF"),
            Text("= 6.75 (Exact Area)", font="Arial", font_size=28, color="#3BE39A", weight=BOLD),
        ).arrange(DOWN, buff=0.18).move_to(result_box.get_center())

        self.play(FadeIn(result_box, scale=0.92), Write(result_text), run_time=1.2)
        self.wait(1.3)
