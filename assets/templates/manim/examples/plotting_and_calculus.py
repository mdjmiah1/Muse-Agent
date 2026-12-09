from manim import *
import numpy as np


class SinAndCosPlotExample(Scene):
    """
    Adapted from Manim Community Example Gallery (MIT License).
    Plots y = sin(x) and y = cos(x) together on shared axes for Class 9–12 Trig.

    Render:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/examples/plotting_and_calculus.py" SinAndCosPlotExample
    """

    def construct(self):
        self.camera.background_color = "#081626"

        axes = Axes(
            x_range=[-PI * 1.2, PI * 1.2, PI / 2],
            y_range=[-1.4, 1.4, 1],
            x_length=9.2,
            y_length=4.2,
            axis_config={"color": "#6BA4C9", "stroke_width": 2.5},
        ).shift(UP * 0.05)

        sin_graph = axes.plot(np.sin, x_range=[-PI, PI], color="#38CEF5", stroke_width=4.5)
        cos_graph = axes.plot(np.cos, x_range=[-PI, PI], color="#F6C94E", stroke_width=4.5)

        sin_lbl = Text("y = sin(x)", font="Arial", font_size=26, color="#38CEF5").to_corner(UR, buff=0.55)
        cos_lbl = Text("y = cos(x)", font="Arial", font_size=26, color="#F6C94E").next_to(sin_lbl, DOWN, aligned_edge=LEFT, buff=0.14)

        self.play(Create(axes), run_time=1.0)
        self.play(Create(sin_graph), FadeIn(sin_lbl), run_time=1.5)
        self.play(Create(cos_graph), FadeIn(cos_lbl), run_time=1.5)
        self.wait(1.2)


class ArgMinExample(Scene):
    """
    Adapted from Manim Community Example Gallery (MIT License).
    Visualizes finding the minimum point (argmin) of a quadratic curve.

    Render:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/examples/plotting_and_calculus.py" ArgMinExample
    """

    def construct(self):
        self.camera.background_color = "#081626"

        axes = Axes(
            x_range=[0, 10, 2],
            y_range=[0, 18, 4],
            x_length=8.6,
            y_length=4.4,
            axis_config={"color": "#6BA4C9", "stroke_width": 2.5},
        ).shift(UP * 0.05)

        func = lambda x: 0.75 * ((x - 5) ** 2) + 2.5
        graph = axes.plot(func, x_range=[0.8, 9.2], color="#38CEF5", stroke_width=4.5)

        t = ValueTracker(1.2)
        dot = always_redraw(lambda: Dot(axes.c2p(t.get_value(), func(t.get_value())), color="#F6C94E", radius=0.12))
        readout = always_redraw(
            lambda: Text(
                f"x = {t.get_value():.2f},  f(x) = {func(t.get_value()):.2f}",
                font="Arial",
                font_size=26,
                color="#FFE08A",
            ).to_corner(UR, buff=0.55)
        )

        self.play(Create(axes), Create(graph), FadeIn(dot, readout), run_time=1.4)
        self.play(t.animate.set_value(8.5), run_time=1.6, rate_func=smooth)
        self.play(t.animate.set_value(5.0), run_time=1.5, rate_func=smooth)

        min_tag = Text("Minimum at x = 5.0", font="Arial", font_size=26, color="#3BE39A", weight=BOLD).next_to(
            axes.c2p(5.0, func(5.0)), DOWN, buff=0.3
        )
        self.play(FadeIn(min_tag, shift=UP * 0.15), run_time=0.8)
        self.wait(1.2)


class GraphAreaPlotExample(Scene):
    """
    Adapted from Manim Community Example Gallery (MIT License).
    Highlights the bounded area between two curves f(x) and g(x).

    Render:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/examples/plotting_and_calculus.py" GraphAreaPlotExample
    """

    def construct(self):
        self.camera.background_color = "#081626"

        axes = Axes(
            x_range=[0, 5, 1],
            y_range=[0, 6, 1],
            x_length=8.6,
            y_length=4.4,
            axis_config={"color": "#6BA4C9", "stroke_width": 2.5},
        ).shift(UP * 0.05)

        c1 = axes.plot(lambda x: 4 * x - x * x, x_range=[0, 4], color="#38CEF5", stroke_width=4.5)
        c2 = axes.plot(lambda x: 0.5 * x + 0.5, x_range=[0, 4.5], color="#F6C94E", stroke_width=4)
        area = axes.get_area(c1, x_range=[0.5, 3.0], bounded_graph=c2, color=("#38CEF5", "#3BE39A"), opacity=0.55)

        lbl = Text("Bounded Area Between Curves", font="Arial", font_size=26, color="#3BE39A").to_corner(UR, buff=0.55)

        self.play(Create(axes), Create(c1), Create(c2), run_time=1.6)
        self.play(FadeIn(area), FadeIn(lbl), run_time=1.2)
        self.wait(1.4)
