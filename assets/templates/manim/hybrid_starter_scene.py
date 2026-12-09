from manim import *


class HybridStarterScene(Scene):
    """
    MUSE Manim + Remotion Hybrid Starter Scene (1920x1080, 30 fps).
    Rules built in:
    - Background matches Remotion hybrid canvas (#081626).
    - Keep all visual elements inside y in [-2.0, +2.2] so Remotion's top
      TitleBadge and bottom StepProgressBar never overlap Manim content.
    - Uses standard Arial/Unicode Text (no LaTeX required on Windows); avoid
      rare Unicode subscripts like ₁ that can render as tofu boxes in Arial —
      use positioned small Text("1") instead.

    Render command:
      manim -qh --fps 30 --media_dir "assets/templates/manim/media" "assets/templates/manim/hybrid_starter_scene.py" HybridStarterScene
    """

    def construct(self):
        self.camera.background_color = "#081626"

        axes = Axes(
            x_range=[0, 5, 1],
            y_range=[0, 5, 1],
            x_length=7.8,
            y_length=4.2,
            axis_config={"color": "#6BA4C9", "stroke_width": 3},
        ).shift(UP * 0.05)

        curve = axes.plot(lambda x: 0.2 * x * x + 0.5, x_range=[0.2, 4.5], color="#38CEF5", stroke_width=5)
        label = Text("f(x) = 0.2x² + 0.5", font="Arial", font_size=28, color="#38CEF5").to_edge(RIGHT, buff=0.8).shift(UP * 1.2)

        self.play(Create(axes), run_time=1.0)
        self.play(Create(curve), FadeIn(label), run_time=1.5)
        self.wait(1.5)
