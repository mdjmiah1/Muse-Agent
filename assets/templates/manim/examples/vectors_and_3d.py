from manim import *
import numpy as np


class VectorArrowExample(Scene):
    """
    Adapted from Manim Community Example Gallery (MIT License).
    Demonstrates 2D vector addition (u + v = w) on a NumberPlane.

    Render:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/examples/vectors_and_3d.py" VectorArrowExample
    """

    def construct(self):
        self.camera.background_color = "#081626"

        plane = NumberPlane(
            x_range=[-5, 5, 1],
            y_range=[-3, 3, 1],
            background_line_style={"stroke_color": "#2C5473", "stroke_width": 1.5, "stroke_opacity": 0.55},
        ).scale(0.85)

        v1 = Arrow(plane.c2p(0, 0), plane.c2p(2.5, 1.0), buff=0, color="#38CEF5", stroke_width=6)
        v2 = Arrow(plane.c2p(2.5, 1.0), plane.c2p(4.0, 2.5), buff=0, color="#F6C94E", stroke_width=6)
        v_sum = Arrow(plane.c2p(0, 0), plane.c2p(4.0, 2.5), buff=0, color="#3BE39A", stroke_width=6.5)

        l1 = Text("u = (2.5, 1)", font="Arial", font_size=24, color="#38CEF5").next_to(v1, DOWN, buff=0.18)
        l2 = Text("v = (1.5, 1.5)", font="Arial", font_size=24, color="#F6C94E").next_to(v2, RIGHT, buff=0.18)
        ls = Text("u + v = (4, 2.5)", font="Arial", font_size=26, color="#3BE39A", weight=BOLD).next_to(v_sum, UL, buff=0.12)

        self.play(FadeIn(plane), run_time=0.8)
        self.play(GrowArrow(v1), FadeIn(l1), run_time=0.9)
        self.play(GrowArrow(v2), FadeIn(l2), run_time=0.9)
        self.play(GrowArrow(v_sum), FadeIn(ls), run_time=1.0)
        self.wait(1.2)


class ThreeDSurfacePlotExample(ThreeDScene):
    """
    Adapted from Manim Community Example Gallery (MIT License).
    Renders a smooth 3D Gaussian bell surface with ambient orbital camera.

    Render:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/examples/vectors_and_3d.py" ThreeDSurfacePlotExample
    """

    def construct(self):
        self.camera.background_color = "#081626"
        self.set_camera_orientation(phi=68 * DEGREES, theta=-45 * DEGREES)

        axes = ThreeDAxes(
            x_range=[-3, 3, 1],
            y_range=[-3, 3, 1],
            z_range=[0, 2.5, 1],
            x_length=6.0,
            y_length=6.0,
            z_length=3.5,
            axis_config={"color": "#4F7D9E", "stroke_width": 2},
        )

        surface = Surface(
            lambda u, v: axes.c2p(u, v, 2.1 * np.exp(-0.35 * (u * u + v * v))),
            u_range=[-2.6, 2.6],
            v_range=[-2.6, 2.6],
            resolution=(20, 20),
            fill_opacity=0.82,
            checkerboard_colors=["#38CEF5", "#1F85B8"],
            stroke_color="#9CEBFF",
            stroke_width=0.6,
        )

        tag = Text("z = 2.1 * exp(-0.35(x² + y²))", font="Arial", font_size=24, color="#7BD8FF").to_corner(UR, buff=0.55)
        self.add_fixed_in_frame_mobjects(tag)

        self.play(Create(axes), Create(surface), FadeIn(tag), run_time=1.8)
        self.begin_ambient_camera_rotation(rate=0.35)
        self.wait(4.0)
        self.stop_ambient_camera_rotation()
        self.wait(0.6)
