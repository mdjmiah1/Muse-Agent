from manim import *


class Geometry3DTemplate(ThreeDScene):
    """
    MUSE Manim Starter Template: 3D Solid Geometry (Cylinder & Sphere Volume).
    Uses ThreeDScene with smooth ambient camera orbit + fixed-in-frame formula
    readout compatible with Remotion Hybrid safe-zones.

    Render command:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/geometry_3d_template.py" Geometry3DTemplate
    """

    def construct(self):
        self.camera.background_color = "#081626"
        self.set_camera_orientation(phi=68 * DEGREES, theta=-42 * DEGREES)

        axes = ThreeDAxes(
            x_range=[-3, 3, 1],
            y_range=[-3, 3, 1],
            z_range=[-2, 3, 1],
            x_length=6.5,
            y_length=6.5,
            z_length=4.8,
            axis_config={"color": "#4F7D9E", "stroke_width": 2},
        )

        cylinder = Cylinder(radius=1.15, height=2.6, direction=OUT, fill_opacity=0.68, fill_color="#38CEF5", stroke_color="#9CEBFF", stroke_width=1.2)
        cylinder.move_to(LEFT * 1.4 + OUT * 0.2)

        sphere = Sphere(radius=1.1, fill_opacity=0.72, checkerboard_colors=["#3BE39A", "#1E9E68"])
        sphere.move_to(RIGHT * 1.65 + OUT * 0.2)

        # Fixed-in-frame 2D formula overlay (stays flat while 3D camera orbits)
        formulas = VGroup(
            Text("Cylinder: V = pi * r² * h", font="Arial", font_size=26, color="#7BD8FF"),
            Text("Sphere:   V = (4/3) * pi * r³", font="Arial", font_size=26, color="#3BE39A"),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.16).to_corner(UR, buff=0.55)
        self.add_fixed_in_frame_mobjects(formulas)

        self.play(Create(axes), run_time=1.0)
        self.play(Create(cylinder), Create(sphere), FadeIn(formulas), run_time=1.5)
        self.begin_ambient_camera_rotation(rate=0.35)
        self.wait(4.5)
        self.stop_ambient_camera_rotation()
        self.wait(0.8)
