#!/usr/bin/env python3
"""Take 1 silence-split + DP alignment of 52 speech chunks onto 36 script lines.
Scratch analysis for ~/workspace/work-deshexam-gyaanchakshu/ — not a deliverable.
Method: silencedetect (-40dB, d=0.3) -> speech chunks; DP assigns consecutive
chunks to each script line in order, cost from GK calibration
(duration ~= 0.196 + 0.420*words, resid SD 0.354s, n=212 Whisper-verified segs).
"""
import json, re, subprocess, sys

WAV = "audio/ai-studio-take1.wav"
TOTAL = 103.890958

LINES = [
 ("LAUNCH", "জ্ঞানচক্ষু মক টেস্ট, ক্লাস টেন বাংলা, পঞ্চাশটি প্রশ্ন — শুরু করো!"),
 ("Q1-quest", "প্রশ্ন ১: 'সন্ধ্যাতারা' পত্রিকাটি কে নিয়ে এসেছিল?"),
 ("Q1-opt1", "ক, তপনের বাবা"),
 ("Q1-opt2", "খ, ছোটোমাসি আর মেসো"),
 ("Q1-opt3", "গ, পত্রিকার লোক"),
 ("Q1-opt4", "ঘ, পিয়ন"),
 ("Q1-ans", "সঠিক উত্তর, খ, ছোটোমাসি আর মেসো"),
 ("Q1-expl", "'সন্ধ্যাতারা' পত্রিকাটি ছোটোমাসি আর মেসো নিয়ে এসেছিল।"),
 ("Q2-quest", "প্রশ্ন ২: 'জ্ঞানচক্ষু' গল্পটি কোন বয়সের ছেলের মানসিকতা নিয়ে লেখা?"),
 ("Q2-opt1", "ক, শিশু"),
 ("Q2-opt2", "খ, কিশোর"),
 ("Q2-opt3", "গ, যুবক"),
 ("Q2-opt4", "ঘ, বৃদ্ধ"),
 ("Q2-ans", "সঠিক উত্তর, খ, কিশোর"),
 ("Q2-expl", "'জ্ঞানচক্ষু' কিশোর বয়সের ছেলের মানসিকতা নিয়ে লেখা।"),
 ("Q3-quest", 'প্রশ্ন ৩: "তপন কৃতার্থ হয়ে বসে বসে দিন গোনে।" - কিসের জন্য দিন গোনে?'),
 ("Q3-opt1", "ক, গল্প ছাপার অক্ষরে দেখার"),
 ("Q3-opt2", "খ, মেসোর আসার"),
 ("Q3-opt3", "গ, বাড়ি যাওয়ার"),
 ("Q3-opt4", "ঘ, পরীক্ষা শেষ হওয়ার"),
 ("Q3-ans", "সঠিক উত্তর, ক, গল্প ছাপার অক্ষরে দেখার"),
 ("Q3-expl", "তপন গল্প ছাপার অক্ষরে দেখার জন্য দিন গুনছিল।"),
 ("Q4-quest", "প্রশ্ন ৪: তপন যখন বোবার মতো বসে ছিল, তখন সে কী ধমক খেল?"),
 ("Q4-opt1", "ক, তার পায়া ভারী হয়ে গেছে"),
 ("Q4-opt2", "খ, সে খুব অলস"),
 ("Q4-opt3", "গ, সে পড়তে জানে না"),
 ("Q4-opt4", "ঘ, সে মিথ্যুক"),
 ("Q4-ans", "সঠিক উত্তর, ক, তার পায়া ভারী হয়ে গেছে"),
 ("Q4-expl", "বোবার মতো বসে থাকায় তপনকে 'তোর পায়া ভারী হয়ে গেছে' বলে ধমক দেওয়া হয়েছিল।"),
 ("Q5-quest", "প্রশ্ন ৫: তপনের লেখা গল্পের নাম কী ছিল?"),
 ("Q5-opt1", "ক, স্কুলের প্রথম দিন"),
 ("Q5-opt2", "খ, প্রথম পুরস্কার"),
 ("Q5-opt3", "গ, প্রথম অভিজ্ঞতা"),
 ("Q5-opt4", "ঘ, প্রথম দিন"),
 ("Q5-ans", "সঠিক উত্তর, ঘ, প্রথম দিন"),
 ("Q5-expl", "তপনের লেখা গল্পের নাম ছিল 'প্রথম দিন'।"),
]

def get_silences():
    out = subprocess.run(
        ["ffmpeg", "-i", WAV, "-af", "silencedetect=noise=-40dB:d=0.3",
         "-f", "null", "-"], capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    assert len(starts) == len(ends), (len(starts), len(ends))
    return list(zip(starts, ends))

def main():
    sils = get_silences()
    print(f"silences: {len(sils)}")
    # speech chunks: [prev_end or 0, next_start or TOTAL]
    chunks = []
    prev_end = 0.0
    for s, e in sils:
        chunks.append((round(prev_end, 3), round(s, 3)))
        prev_end = e
    chunks.append((round(prev_end, 3), TOTAL))
    print(f"chunks: {len(chunks)}")
    for i, (a, b) in enumerate(chunks):
        print(f"  C{i+1:02d} {a:7.3f}-{b:7.3f} dur {b-a:5.3f}")

    # DP alignment: chunks -> lines
    A, B, SD = 0.196, 0.420, 0.354
    n, m = len(chunks), len(LINES)
    INF = float("inf")
    # dp[i][j] = min cost assigning first i chunks to first j lines
    dp = [[INF]*(m+1) for _ in range(n+1)]
    bk = [[None]*(m+1) for _ in range(n+1)]
    dp[0][0] = 0.0
    for i in range(n+1):
        for j in range(m+1):
            if dp[i][j] == INF:
                continue
            if j >= m:
                continue
            words = len(LINES[j][1].split())
            exp = A + B*words
            # line j takes k chunks (1..4), must leave enough chunks for remaining lines
            for k in range(1, 5):
                if i+k > n:
                    break
                if (n-(i+k)) < (m-j-1):
                    break
                dur = chunks[i+k-1][1] - chunks[i][0]
                cost = ((dur-exp)/SD)**2
                if dp[i][j]+cost < dp[i+k][j+1]:
                    dp[i+k][j+1] = dp[i][j]+cost
                    bk[i+k][j+1] = (i, j, k)
    print(f"\nDP total cost: {dp[n][m]:.2f} (mean per line {dp[n][m]/m:.2f})")
    # backtrack
    assign = []
    i, j = n, m
    while (i, j) != (0, 0):
        pi, pj, k = bk[i][j]
        assign.append((pj, pi, i))  # line idx, chunk start idx, chunk end idx(excl)
        i, j = pi, pj
    assign.reverse()
    print("\nAlignment:")
    result = []
    for li, cs, ce in assign:
        name, text = LINES[li]
        start = chunks[cs][0]; end = chunks[ce-1][1]
        dur = round(end-start, 3)
        words = len(text.split())
        exp = A + B*words
        nch = ce-cs
        flag = ""
        if abs(dur-exp) > 2*SD:
            flag = "  <-- OUTLIER (>2 SD)"
        print(f"  {name:9s} chunks C{cs+1:02d}-C{ce:02d} ({nch}) {start:7.3f}-{end:7.3f} dur {dur:5.3f} exp {exp:5.2f} wps {words/dur:4.2f}{flag}")
        result.append({"name": name, "text": text, "start": start, "end": end,
                       "duration": dur, "_chunks": f"C{cs+1}-C{ce}", "_exp": round(exp,2)})
    json.dump({"chunks": chunks, "alignment": result, "dp_cost": dp[n][m]},
              open("src/verify-take1/dp-alignment.json", "w"), ensure_ascii=False, indent=1)
    print("\nsaved src/verify-take1/dp-alignment.json")

if __name__ == "__main__":
    main()
