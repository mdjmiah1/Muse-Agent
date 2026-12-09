from manim import *


class JogAnkoCarryDemo(Scene):
    """
    13-second Manim Community demo: 2-digit Addition with Carry (27 + 15 = 42).
    Left: Visual place-value Ten-Rods and Unit-Cubes where 10 unit cubes fuse
          into a new emerald Ten-Rod and fly to the Tens column.
    Right: Synchronized vertical column addition with glowing carry +1.
    Kept vertically framed inside y in [-2.1, +2.3] for clean Remotion HUD clearance.
    """

    def make_ten_rod(self, color="#38CEF5", stroke="#0D4F73"):
        return RoundedRectangle(
            corner_radius=0.07,
            width=0.34,
            height=1.65,
            fill_color=color,
            fill_opacity=0.92,
            stroke_color=stroke,
            stroke_width=2.5,
        )

    def make_unit_cube(self, color="#F7B733", stroke="#8C5808"):
        return RoundedRectangle(
            corner_radius=0.05,
            width=0.28,
            height=0.28,
            fill_color=color,
            fill_opacity=0.95,
            stroke_color=stroke,
            stroke_width=2,
        )

    def construct(self):
        self.camera.background_color = "#081626"

        # === LEFT PANEL: PLACE-VALUE BLOCKS (Tens & Ones) ===
        tens_header = Text("TENS (10s)", font="Arial", font_size=22, color="#7BD8FF").move_to(LEFT * 4.5 + UP * 1.95)
        ones_header = Text("ONES (1s)", font="Arial", font_size=22, color="#FFE08A").move_to(LEFT * 1.6 + UP * 1.95)
        divider = DashedLine(LEFT * 3.05 + UP * 2.1, LEFT * 3.05 + DOWN * 2.1, color="#3B6282", stroke_width=2)

        # Row 1: 27 = 2 ten-rods + 7 unit cubes
        rods_27 = VGroup(*[self.make_ten_rod() for _ in range(2)]).arrange(RIGHT, buff=0.18).move_to(LEFT * 4.65 + UP * 0.7)
        cubes_27 = VGroup(*[self.make_unit_cube() for _ in range(7)]).arrange_in_grid(rows=2, cols=4, buff=0.12).move_to(LEFT * 1.6 + UP * 0.7)

        # Row 2: 15 = 1 ten-rod + 5 unit cubes
        rods_15 = VGroup(self.make_ten_rod(color="#4FD8FF")).move_to(LEFT * 4.91 + DOWN * 1.2)
        cubes_15 = VGroup(*[self.make_unit_cube(color="#FFCA57") for _ in range(5)]).arrange_in_grid(rows=2, cols=3, buff=0.12).move_to(LEFT * 1.7 + DOWN * 1.2)

        # === RIGHT PANEL: VERTICAL COLUMN ADDITION ===
        col_x_t = 2.95
        col_x_o = 3.95

        t_lbl = Text("T", font="Arial", font_size=22, color="#7BD8FF").move_to(RIGHT * col_x_t + UP * 1.65)
        o_lbl = Text("O", font="Arial", font_size=22, color="#FFE08A").move_to(RIGHT * col_x_o + UP * 1.65)

        d2 = Text("2", font="Arial", font_size=64, color="#38CEF5", weight=BOLD).move_to(RIGHT * col_x_t + UP * 0.65)
        d7 = Text("7", font="Arial", font_size=64, color="#F7B733", weight=BOLD).move_to(RIGHT * col_x_o + UP * 0.65)
        plus = Text("+", font="Arial", font_size=54, color="#FFFFFF", weight=BOLD).move_to(RIGHT * 2.15 + DOWN * 0.25)
        d1 = Text("1", font="Arial", font_size=64, color="#4FD8FF", weight=BOLD).move_to(RIGHT * col_x_t + DOWN * 0.25)
        d5 = Text("5", font="Arial", font_size=64, color="#FFCA57", weight=BOLD).move_to(RIGHT * col_x_o + DOWN * 0.25)
        sum_line = Line(RIGHT * 1.9 + DOWN * 0.85, RIGHT * 4.5 + DOWN * 0.85, color="#FFFFFF", stroke_width=4)

        # Beat 1: Show 27 and 15 on both visual blocks and column addition
        self.play(
            FadeIn(tens_header, ones_header, divider, t_lbl, o_lbl),
            LaggedStart(*[FadeIn(r, shift=UP * 0.2) for r in rods_27], lag_ratio=0.15),
            LaggedStart(*[FadeIn(c, scale=0.6) for c in cubes_27], lag_ratio=0.06),
            FadeIn(d2, d7, shift=DOWN * 0.15),
            run_time=1.6,
        )
        self.play(
            FadeIn(rods_15, shift=UP * 0.2),
            LaggedStart(*[FadeIn(c, scale=0.6) for c in cubes_15], lag_ratio=0.08),
            FadeIn(plus, d1, d5, sum_line),
            run_time=1.4,
        )
        self.wait(0.5)

        # Beat 2: Combine Ones (7 + 5 = 12) -> group 10 cubes to bundle into 1 Ten-Rod
        all_ones = VGroup(*cubes_27, *cubes_15)
        ten_group = VGroup(*all_ones[:10])
        rem_two = VGroup(*all_ones[10:])

        ones_note = Text("7 + 5 = 12", font="Arial", font_size=30, color="#FFE08A", weight=BOLD).move_to(RIGHT * 3.45 + DOWN * 1.95)
        self.play(
            ten_group.animate.arrange_in_grid(rows=2, cols=5, buff=0.09).move_to(LEFT * 1.6 + UP * 0.25),
            rem_two.animate.arrange(RIGHT, buff=0.14).move_to(LEFT * 1.6 + DOWN * 1.15),
            FadeIn(ones_note, shift=UP * 0.15),
            run_time=1.4,
        )
        bundle_box = SurroundingRectangle(ten_group, color="#3BE39A", buff=0.14, corner_radius=0.12, stroke_width=3)
        self.play(Create(bundle_box), run_time=0.6)
        self.wait(0.3)

        # Beat 3: Fuse 10 unit cubes into 1 glowing Emerald Ten-Rod & fly to Tens column (Carry +1!)
        carried_rod = self.make_ten_rod(color="#3BE39A", stroke="#116641").move_to(LEFT * 1.6 + UP * 0.25)
        carry_1 = Text("+1", font="Arial", font_size=34, color="#3BE39A", weight=BOLD).move_to(RIGHT * col_x_t + UP * 1.25)
        ans_ones = Text("2", font="Arial", font_size=66, color="#FFE08A", weight=BOLD).move_to(RIGHT * col_x_o + DOWN * 1.38)

        self.play(
            FadeOut(bundle_box),
            ReplacementTransform(ten_group, carried_rod),
            run_time=0.9,
        )
        self.play(
            carried_rod.animate.move_to(LEFT * 3.6 + UP * 0.7),
            FadeIn(carry_1, shift=UP * 0.25),
            FadeIn(ans_ones, scale=1.15),
            run_time=1.2,
        )
        self.wait(0.4)

        # Beat 4: Sum Tens (1 + 2 + 1 = 4) & reveal final answer 42!
        all_tens = VGroup(*rods_27, rods_15[0], carried_rod)
        tens_note = Text("1 + 2 + 1 = 4", font="Arial", font_size=30, color="#38CEF5", weight=BOLD).move_to(RIGHT * 3.45 + DOWN * 1.95)
        ans_tens = Text("4", font="Arial", font_size=66, color="#3BE39A", weight=BOLD).move_to(RIGHT * col_x_t + DOWN * 1.38)

        self.play(
            all_tens.animate.arrange(RIGHT, buff=0.18).move_to(LEFT * 4.45 + DOWN * 0.1),
            ReplacementTransform(ones_note, tens_note),
            FadeIn(ans_tens, scale=1.15),
            run_time=1.3,
        )

        # Highlight final answer box (42)
        ans_group = VGroup(ans_tens, ans_ones)
        ans_box = SurroundingRectangle(ans_group, color="#3BE39A", buff=0.18, corner_radius=0.15, stroke_width=3.5)
        final_eq = Text("27 + 15 = 42", font="Arial", font_size=34, color="#3BE39A", weight=BOLD).move_to(RIGHT * 3.45 + DOWN * 1.98)
        self.play(
            Create(ans_box),
            ReplacementTransform(tens_note, final_eq),
            run_time=0.9,
        )
        self.wait(1.4)
