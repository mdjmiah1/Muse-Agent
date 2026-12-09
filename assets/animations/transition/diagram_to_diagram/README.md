# Diagram-to-Diagram

একটি Diagram শান্তভাবে মিলিয়ে যায়; সম্পর্কিত পরের Diagram আসে এবং তার নতুন রেখাগুলো draw হয়। একই ধারণার পরের অবস্থা বা related representation দেখাতে ব্যবহার করুন।

- `diagram_to_diagram.css` — short dissolve, small scale settle, SVG path draw।
- `preview.html` — auto-playing SVG example ও replay button।
- যে SVG path আঁকতে হবে তাতে `.muse-diagram__draw` class দিন।
- Axis, arrow, label ও scale সঠিক কিনা আলাদাভাবে যাচাই করুন; animation যেন ভুল সম্পর্ক বোঝায় না।
