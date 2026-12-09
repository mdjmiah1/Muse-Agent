// remotion-studio/src/kit25d-templates/documentary-vox/newspaperCore.ts

export type NewspaperColumn = {
  headingBn: string;
  bodyBn: string;
  isTarget?: boolean;
};

export type NewspaperFrontPageZoomProps = {
  mastheadBn: string;
  issueDateBn: string;
  priceTagBn: string;
  mainHeadlineBn: string;
  subHeadlineBn: string;
  columns: NewspaperColumn[];
  enableSfx?: boolean;
  summaryBn?: string;
  sourceBn?: string;
};

type FontConfig = {
  serif: string;
  sans: string;
};

// সাহায্যকারী ম্যাথ ও ইজিং ফাংশন
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

// ক্যামেরা জুম ও প্যান ক্যালকুলেশন (60–240f)
function cameraAt(frame: number, targetIdx: number) {
  const zoomIn = easeInOutCubic((frame - 60) / 38);
  const zoomOut = easeInOutCubic((frame - 220) / 28);
  const active = clamp(zoomIn - zoomOut * 0.35, 0, 1);

  const scale = 1 + active * 0.65; // 1.0 → 1.65x
  // ৩ কলামের X-অফসেট (বাম: +290, মাঝ: 0, ডান: -290)
  const colOffsets = [290, 0, -290];
  const tx = (colOffsets[targetIdx] ?? 0) * active;
  const ty = -135 * active;

  return { scale, tx, ty, active };
}

// হলুদ হাইলাইটার সুইপ প্রগ্রেস (95–210f)
function highlighterFill(frame: number, lineIndex: number, totalLines: number): number {
  const start = 98 + lineIndex * (80 / Math.max(totalLines, 1));
  const duration = 22;
  return easeOutCubic((frame - start) / duration);
}

const defaultProps: NewspaperFrontPageZoomProps = {
  mastheadBn: "দৈনিক যুগান্তর • আর্কাইভ সংস্করণ",
  issueDateBn: "বৃহস্পতিবার, ১৬ আগস্ট ১৯৪৭ • কলিকাতা",
  priceTagBn: "মূল্য: দুই আনা",
  mainHeadlineBn: "উপমহাদেশে নতুন সূর্যোদয়: ইতিহাসের বাঁক বদল",
  subHeadlineBn:
    "শতাব্দী প্রাচীন ঔপনিবেশিক শাসনের অবসান, নতুন মানচিত্র ও অর্থনীতির পথে বাংলা",
  columns: [
    {
      headingBn: "কলকাতার রাজপথে জনস্রোত",
      bodyBn:
        "গত মধ্যরাত থেকেই শহরের প্রধান সড়কগুলোতে মানুষের ঢল নামে। স্বাধীনতার বার্তা ছড়িয়ে পড়তেই সর্বত্র উচ্ছ্বাস ও আলোচনার ঝড় ওঠে।",
    },
    {
      headingBn: "বাণিজ্য ও শিল্পে নতুন নীতি",
      bodyBn:
        "পাট ও বস্ত্রশিল্পের ভবিষ্যৎ নিয়ে বিশেষজ্ঞরা সতর্ক। সীমান্ত পুনর্বিন্যাসের ফলে কাঁচামাল সরবরাহে বড় পরিবর্তনের ইঙ্গিত মিলেছে।",
      isTarget: true,
    },
    {
      headingBn: "আন্তর্জাতিক মহলের প্রতিক্রিয়া",
      bodyBn:
        "লন্ডন ও ওয়াশিংটনের কূটনৈতিক মহল এই ঐতিহাসিক রূপান্তরকে নিবিড়ভাবে পর্যবেক্ষণ করছে। দক্ষিণ এশিয়ার ভূ-রাজনীতিতে নতুন অধ্যায়ের সূচনা।",
    },
  ],
  enableSfx: true,
  summaryBn:
    "১৯৪৭-এর দেশভাগ শুধু মানচিত্র নয়, বাংলার পাট ও বস্ত্রশিল্পের অর্থনীতিকেও আমূল বদলে দিয়েছিল।",
  sourceBn: "আর্কাইভ সূত্র: দৈনিক যুগান্তর, ১৬ আগস্ট ১৯৪৭",
};

function render(
  frame: number,
  props: NewspaperFrontPageZoomProps,
  fonts: FontConfig
): string {
  const cols = props.columns?.length ? props.columns : defaultProps.columns;
  const targetIdx = Math.max(
    0,
    cols.findIndex((c) => c.isTarget)
  );
  const targetCol = cols[targetIdx] || cols[0];

  // ১. ডেস্ক ড্রপ (0–45f): scale(0.6) rotate(-8deg) → scale(1) rotate(-1deg)
  const dropT = easeOutCubic(frame / 45);
  const dropScale = 0.6 + dropT * 0.4;
  const dropRotate = -8 + dropT * 7;
  const dropY = (1 - dropT) * -140;
  const dropOpacity = clamp(frame / 12);

  // ২. ক্যামেরা জুম (60–240f)
  const cam = cameraAt(frame, targetIdx);

  // ৩. সারাংশ-পিল (250–360f)
  const pillT = easeOutCubic((frame - 250) / 26);
  const pillY = (1 - pillT) * 70;

  const summaryText = props.summaryBn || targetCol.headingBn;
  const sourceText =
    props.sourceBn || `${props.mastheadBn} • ${props.issueDateBn}`;

  // কলাম HTML তৈরি
  const columnsHtml = cols
    .slice(0, 3)
    .map((col, idx) => {
      const isTarget = idx === targetIdx;
      const sentences = col.bodyBn.split(/(?<=।)\s*/).filter(Boolean);

      const bodyHtml = isTarget
        ? sentences
          .map((line, lIdx) => {
            const fill = highlighterFill(frame, lIdx, sentences.length) * 100;
            return `<span style="
                background-image: linear-gradient(transparent 12%, rgba(250, 204, 21, 0.58) 12%, rgba(250, 204, 21, 0.58) 92%, transparent 92%);
                background-repeat: no-repeat;
                background-size: ${fill.toFixed(1)}% 100%;
                padding: 2px 4px;
                border-radius: 3px;
                box-decoration-break: clone;
                -webkit-box-decoration-break: clone;
              ">${line}</span>`;
          })
          .join(" ")
        : col.bodyBn;

      return `
        <div style="
          flex: 1;
          padding: 0 22px;
          border-right: ${idx < 2 ? "1.5px solid rgba(42,24,13,0.28)" : "none"};
          opacity: ${isTarget ? 1 : 1 - cam.active * 0.32};
        ">
          <h3 style="
            font-family: ${fonts.serif};
            font-size: 27px;
            font-weight: 700;
            line-height: 1.3;
            margin: 0 0 14px 0;
            color: #1c1209;
            border-bottom: 1.5px solid rgba(28,18,9,0.45);
            padding-bottom: 8px;
          ">${col.headingBn}</h3>
          <p style="
            font-family: ${fonts.serif};
            font-size: 21px;
            line-height: 1.72;
            margin: 0;
            color: #261a10;
            text-align: justify;
          ">${bodyHtml}</p>
        </div>
      `;
    })
    .join("");

  return `
    <div style="
      position: relative;
      width: 1920px;
      height: 1080px;
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 45%, rgba(92, 54, 29, 0.45) 0%, rgba(28, 15, 8, 0.96) 80%),
        repeating-linear-gradient(90deg, #2a180d 0px, #2f1b0f 4px, #26150b 8px);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <!-- ক্যামেরা র‍্যাপার -->
      <div style="
        transform: translate(${cam.tx.toFixed(1)}px, ${cam.ty.toFixed(1)}px) scale(${cam.scale.toFixed(4)});
        transform-origin: center center;
        will-change: transform;
      ">
        <!-- সংবাদপত্রের পাতা -->
        <div style="
          width: 1380px;
          min-height: 860px;
          background: linear-gradient(135deg, #efe4c8 0%, #e5d5b0 55%, #d9c59a 100%);
          color: #1c1209;
          padding: 44px 56px 52px 56px;
          box-sizing: border-box;
          box-shadow: 0 32px 75px rgba(0, 0, 0, 0.72), inset 0 0 90px rgba(102, 68, 28, 0.25);
          border: 1px solid rgba(90, 62, 30, 0.35);
          opacity: ${dropOpacity.toFixed(3)};
          transform: translateY(${dropY.toFixed(1)}px) scale(${dropScale.toFixed(4)}) rotate(${dropRotate.toFixed(2)}deg);
        ">
          <!-- মাস্টহেড -->
          <div style="text-align: center; border-bottom: 4px double #1c1209; padding-bottom: 14px;">
            <div style="
              font-family: ${fonts.serif};
              font-size: 52px;
              font-weight: 700;
              letter-spacing: 1px;
              color: #170e07;
            ">${props.mastheadBn}</div>
            <div style="
              display: flex;
              justify-content: space-between;
              font-family: ${fonts.sans};
              font-size: 18px;
              font-weight: 500;
              color: #3d2a18;
              margin-top: 10px;
              padding-top: 8px;
              border-top: 1px solid rgba(28,18,9,0.4);
            ">
              <span>${props.issueDateBn}</span>
              <span>বিশেষ ঐতিহাসিক সংস্করণ</span>
              <span>${props.priceTagBn}</span>
            </div>
          </div>

          <!-- প্রধান শিরোনাম -->
          <div style="text-align: center; padding: 26px 0 22px 0; border-bottom: 2px solid #1c1209; margin-bottom: 26px;">
            <h1 style="
              font-family: ${fonts.serif};
              font-size: 54px;
              font-weight: 700;
              line-height: 1.2;
              margin: 0 0 12px 0;
              color: #120b05;
            ">${props.mainHeadlineBn}</h1>
            <p style="
              font-family: ${fonts.sans};
              font-size: 24px;
              font-weight: 500;
              margin: 0;
              color: #3a2716;
            ">${props.subHeadlineBn}</p>
          </div>

          <!-- ৩টি কলাম -->
          <div style="display: flex; margin: 0 -22px;">
            ${columnsHtml}
          </div>
        </div>
      </div>

      <!-- ভিনিয়েট ওভারলে -->
      <div style="
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(circle at center, transparent 52%, rgba(12, 6, 3, 0.72) 100%);
      "></div>

      <!-- আধুনিক বাংলা সারাংশ-পিল (250–360f) -->
      <div style="
        position: absolute;
        bottom: 48px;
        left: 50%;
        transform: translate(-50%, ${pillY.toFixed(1)}px);
        opacity: ${pillT.toFixed(3)};
        width: 1260px;
        background: rgba(15, 23, 34, 0.92);
        border: 1.5px solid rgba(250, 204, 21, 0.55);
        border-left: 8px solid #facc15;
        border-radius: 16px;
        padding: 24px 34px;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65);
        font-family: ${fonts.sans};
      ">
        <div style="
          font-size: 28px;
          font-weight: 700;
          color: #f8fafc;
          line-height: 1.4;
          margin-bottom: 8px;
        ">${summaryText}</div>
        <div style="
          font-size: 18px;
          font-weight: 500;
          color: #facc15;
          letter-spacing: 0.3px;
        ">${sourceText}</div>
      </div>
    </div>
  `;
}

const NewsCore = {
  defaultProps,
  render,
  SFX: {
    flip: 4,
    chalk: 95,
  },
};

export default NewsCore;