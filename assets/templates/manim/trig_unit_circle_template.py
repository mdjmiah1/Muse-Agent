from manim import *
import numpy as np


class TrigUnitCircleTemplate(Scene):
    """
    MUSE Manim Starter Template: Trigonometry Unit Circle & Live Sine Wave.
    Shows rotating angle theta on the left unit circle projecting its vertical
    height sin(theta) onto a live wave curve on the right.

    Render command:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/trig_unit_circle_template.py" TrigUnitCircleTemplate
    """

    def construct(self):
        self.camera.background_color = "#081626"

        center = LEFT * 3.6 + UP * 0.05
        radius = 1.85
        theta = ValueTracker(0.0)

        circle = Circle(radius=radius, color="#6BA4C9", stroke_width=3).move_to(center)
        h_axis = Line(center + LEFT * (radius + 0.35), center + RIGHT * (radius + 0.35), color="#3B6282", stroke_width=2)
        v_axis = Line(center + DOWN * (radius + 0.35), center + UP * (radius + 0.35), color="#3B6282", stroke_width=2)

        wave_axes = Axes(
            x_range=[0, TAU, PI / 2],
            y_range=[-1.3, 1.3, 1],
            x_length=5.4,
            y_length=radius * 2.6,
            axis_config={"color": "#4F7D9E", "stroke_width": 2.5},
            tips=False,
        ).move_to(RIGHT * 2.4 + UP * 0.05)

        wave_lbl = Text("y = sin(theta)", font="Arial", font_size=26, color="#3BE39A").next_to(wave_axes, UP, buff=0.22)

        # Dynamic rotating radius, vertical sin projection, dot, and live sine trace
        def point_on_circle():
            t = theta.get_value()
            return center + np.array([radius * np.cos(t), radius * np.sin(t), 0])

        radius_vec = always_redraw(lambda: Line(center, point_on_circle(), color="#F6C94E", stroke_width=4))
        sin_bar = always_redraw(
            lambda: Line(
                np.array([point_on_circle()[0], center[1], 0]),
                point_on_circle(),
                color="#3BE39A",
                stroke_width=5,
            )
        )
        dot = always_redraw(lambda: Dot(point_on_circle(), color="#FFFFFF", radius=0.09))
        connector = always_redraw(
            lambda: DashedLine(
                point_on_circle(),
                wave_axes.c2p(theta.get_value(), np.sin(theta.get_value())),
                color="#38CEF5",
                stroke_width=2,
            )
        )
        sine_curve = always_redraw(
            lambda: wave_axes.plot(
                np.sin,
                x_range=[0, max(0.02, theta.get_value())],
                color="#3BE39A",
                stroke_width=4.5,
            )
        )

        self.play(Create(circle), FadeIn(h_axis, v_axis, wave_axes, wave_lbl), run_time=1.2)
        self.add(radius_vec, sin_bar, dot, connector, sine_curve)
        self.play(theta.animate.set_value(TAU), run_time=5.5, rate_func=linear)
        self.wait(1.0)
