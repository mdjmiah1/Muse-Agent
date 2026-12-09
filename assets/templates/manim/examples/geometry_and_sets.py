from manim import *


class BooleanOperationsExample(Scene):
    """
    Adapted from Manim Community Example Gallery (MIT License).
    Demonstrates Set Theory Venn Diagram operations: Intersection, Union,
    Exclusion (XOR), and Difference — ideal for Class 8–10 Math.

    Render:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/examples/geometry_and_sets.py" BooleanOperationsExample
    """

    def construct(self):
        self.camera.background_color = "#081626"

        e1 = Ellipse(width=3.6, height=4.4, fill_opacity=0.45, color="#38CEF5", stroke_width=6).move_to(LEFT * 2.2)
        e2 = e1.copy().set_color("#FF6B6B").move_to(LEFT * 0.4)
        grp = VGroup(e1, e2)

        lbl_a = Text("Set A", font="Arial", font_size=26, color="#7BD8FF").next_to(e1, LEFT, buff=0.25)
        lbl_b = Text("Set B", font="Arial", font_size=26, color="#FF9E9E").next_to(e2, RIGHT, buff=0.25)

        self.play(FadeIn(grp, lbl_a, lbl_b), run_time=1.0)

        # Show 4 set operations on the right column
        ops = [
            ("Intersection (A ∩ B)", Intersection(e1, e2, color="#3BE39A", fill_opacity=0.7), UP * 1.45),
            ("Union (A ∪ B)", Union(e1, e2, color="#F6C94E", fill_opacity=0.65), UP * 0.48),
            ("Exclusion (A Δ B)", Exclusion(e1, e2, color="#C88CFF", fill_opacity=0.65), DOWN * 0.48),
            ("Difference (A \\ B)", Difference(e1, e2, color="#FF9442", fill_opacity=0.7), DOWN * 1.45),
        ]

        for name, shape, pos in ops:
            shape.scale(0.22).move_to(RIGHT * 2.1 + pos)
            txt = Text(name, font="Arial", font_size=24, color=shape.get_color()).next_to(shape, RIGHT, buff=0.28)
            self.play(FadeIn(shape, scale=0.8), FadeIn(txt, shift=LEFT * 0.15), run_time=0.8)

        self.wait(1.2)


class BraceAnnotationExample(Scene):
    """
    Adapted from Manim Community Example Gallery (MIT License).
    Demonstrates horizontal, vertical, and sloped distance braces between two points.

    Render:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/examples/geometry_and_sets.py" BraceAnnotationExample
    """

    def construct(self):
        self.camera.background_color = "#081626"

        p1 = LEFT * 2.6 + DOWN * 1.1
        p2 = RIGHT * 2.4 + UP * 1.3
        dot1 = Dot(p1, color="#38CEF5", radius=0.1)
        dot2 = Dot(p2, color="#3BE39A", radius=0.1)
        line = Line(p1, p2, color="#FFFFFF", stroke_width=4)

        b_horiz = Brace(line, color="#F6C94E")
        t_horiz = Text("dx = 5.0", font="Arial", font_size=26, color="#F6C94E").next_to(b_horiz, DOWN, buff=0.18)

        b_slope = Brace(line, direction=line.copy().rotate(PI / 2).get_unit_vector(), color="#38CEF5")
        t_slope = Text("d = √(5² + 2.4²)", font="Arial", font_size=26, color="#38CEF5").next_to(b_slope, UL, buff=0.15)

        self.play(FadeIn(dot1, dot2), Create(line), run_time=1.0)
        self.play(GrowFromCenter(b_horiz), FadeIn(t_horiz), run_time=0.9)
        self.play(GrowFromCenter(b_slope), FadeIn(t_slope), run_time=0.9)
        self.wait(1.2)


class MovingAngleExample(Scene):
    """
    Adapted from Manim Community Example Gallery (MIT License).
    Shows a dynamic rotating angle with live degree readout (0° -> 135° -> 45°).

    Render:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/examples/geometry_and_sets.py" MovingAngleExample
    """

    def construct(self):
        self.camera.background_color = "#081626"

        origin = LEFT * 1.6 + DOWN * 0.9
        theta = ValueTracker(35)

        base_line = Line(origin, origin + RIGHT * 4.4, color="#7BD8FF", stroke_width=4)
        rot_line = always_redraw(
            lambda: Line(origin, origin + RIGHT * 4.2, color="#F6C94E", stroke_width=4.5).rotate(
                theta.get_value() * DEGREES, about_point=origin
            )
        )
        arc = always_redraw(
            lambda: Angle(base_line, rot_line, radius=0.85, color="#3BE39A", stroke_width=4)
        )
        readout = always_redraw(
            lambda: Text(f"Angle = {theta.get_value():.0f}°", font="Arial", font_size=34, color="#3BE39A", weight=BOLD)
            .to_edge(RIGHT, buff=0.8)
            .shift(UP * 0.9)
        )

        self.play(Create(base_line), FadeIn(rot_line, arc, readout), run_time=1.0)
        self.play(theta.animate.set_value(135), run_time=2.0, rate_func=smooth)
        self.wait(0.3)
        self.play(theta.animate.set_value(45), run_time=1.6, rate_func=smooth)
        self.wait(1.0)
