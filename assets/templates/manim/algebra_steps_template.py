from manim import *


class AlgebraStepsTemplate(Scene):
    """
    MUSE Manim Starter Template: Step-by-step Algebra Equation Solving.
    Solves 2x + 6 = 14 -> 2x = 14 - 6 -> 2x = 8 -> x = 4 with color-coded
    highlights and clean Remotion Hybrid safe-zone framing (y in [-2.0, +2.2]).

    Render command:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/algebra_steps_template.py" AlgebraStepsTemplate
    """

    def construct(self):
        self.camera.background_color = "#081626"

        step1 = Text("2x + 6 = 14", font="Arial", font_size=56, color="#FFFFFF", weight=BOLD).shift(UP * 1.45)
        step2 = Text("2x = 14 - 6", font="Arial", font_size=54, color="#7BD8FF", weight=BOLD).shift(UP * 0.45)
        step3 = Text("2x = 8", font="Arial", font_size=54, color="#FFE08A", weight=BOLD).shift(DOWN * 0.55)
        step4 = Text("x = 4", font="Arial", font_size=62, color="#3BE39A", weight=BOLD).shift(DOWN * 1.55)

        hint1 = Text("Move +6 to right -> -6", font="Arial", font_size=24, color="#9AD1F5").next_to(step2, RIGHT, buff=0.65)
        hint2 = Text("Divide both sides by 2", font="Arial", font_size=24, color="#FFE08A").next_to(step4, RIGHT, buff=0.65)

        self.play(Write(step1), run_time=1.0)
        self.wait(0.4)
        self.play(TransformFromCopy(step1, step2), FadeIn(hint1, shift=LEFT * 0.2), run_time=1.1)
        self.wait(0.4)
        self.play(TransformFromCopy(step2, step3), run_time=0.9)
        self.wait(0.4)
        self.play(TransformFromCopy(step3, step4), FadeIn(hint2, shift=LEFT * 0.2), run_time=1.0)

        box = SurroundingRectangle(step4, color="#3BE39A", buff=0.22, corner_radius=0.14, stroke_width=3.5)
        self.play(Create(box), run_time=0.7)
        self.wait(1.2)
