import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  AncientScrollMockup,
  BlueprintDraftMockup,
  BrowserWindowMockup,
  ChalkboardFrameMockup,
  CinemaGrade,
  ExamOMRSheetMockup,
  FlashcardPaperMockup,
  LabClipboardMockup,
  LaptopDeviceMockup,
  MathFormula,
  NotebookPageMockup,
  OpenTextbookMockup,
  PolaroidPhotoMockup,
  SmartphoneMockup,
  StepProgressBar,
  StickyNoteBoardMockup,
  StudioBackdrop,
  TabletMockup,
  TitleBadge,
  toBanglaNum,
  useBanglaFont,
  VintageNewspaperMockup,
  WhiteboardMarkerMockup,
} from '../../kit25d';

export type MockupGalleryShowcaseProps = {
  /** -1 দিলে সব ১৬টি মকআপ একে একে চলবে; ০–১৫ দিলে নির্দিষ্ট ১টি মকআপ স্থির করে দেখাবে */
  selectedIndex?: number;
  enableSfx?: boolean;
};

const MOCKUP_META = [
  {code: 'FlashcardPaperMockup', name: '১. স্টাডি ফ্ল্যাশকার্ড'},
  {code: 'LaptopDeviceMockup', name: '২. অ্যালুমিনিয়াম ল্যাপটপ'},
  {code: 'ChalkboardFrameMockup', name: '৩. ক্লাসরুম গ্রিনবোর্ড'},
  {code: 'NotebookPageMockup', name: '৪. স্পাইরাল নোটবুক'},
  {code: 'OpenTextbookMockup', name: '৫. খোলা পাঠ্যবই'},
  {code: 'LabClipboardMockup', name: '৬. সায়েন্স ক্লিপবোর্ড'},
  {code: 'TabletMockup', name: '৭. আইপ্যাড / ট্যাবলেট'},
  {code: 'SmartphoneMockup', name: '৮. স্মার্টফোন (9:16)'},
  {code: 'StickyNoteBoardMockup', name: '৯. কর্ক পিনবোর্ড'},
  {code: 'VintageNewspaperMockup', name: '১০. ঐতিহাসিক সংবাদপত্র'},
  {code: 'WhiteboardMarkerMockup', name: '১১. আধুনিক হোয়াইটবোর্ড'},
  {code: 'AncientScrollMockup', name: '১২. প্রাচীন পার্চমেন্ট পুঁথি'},
  {code: 'ExamOMRSheetMockup', name: '১৩. বোর্ড পরীক্ষা OMR শিট'},
  {code: 'BlueprintDraftMockup', name: '১৪. ইঞ্জিনিয়ারিং ব্লুপ্রিন্ট'},
  {code: 'PolaroidPhotoMockup', name: '১৫. পোলারয়েড ফটো ফ্রেম'},
  {code: 'BrowserWindowMockup', name: '১৬. আধুনিক ওয়েব ব্রাউজার'},
];

/**
 * Interactive Showcase Template: Preview all 10 Realistic Physical Mockups in one composition!
 * (1920×1080, 30 fps, 25s = 750f → 2.5s per mockup).
 * Set `selectedIndex` to 0..9 in Studio Props to inspect any single mockup directly, or -1 for all 10.
 */
export const MockupGalleryShowcase: React.FC<MockupGalleryShowcaseProps> = ({
  enableSfx = true,
  selectedIndex = -1,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const font = useBanglaFont();

  const perItem = durationInFrames / MOCKUP_META.length; // 75f (2.5s) each
  const activeIdx =
    selectedIndex >= 0 && selectedIndex < MOCKUP_META.length
      ? selectedIndex
      : Math.min(MOCKUP_META.length - 1, Math.floor(frame / perItem));

  const localFrame = selectedIndex >= 0 ? frame : frame - activeIdx * perItem;
  const enterP = spring({config: {damping: 18, stiffness: 130}, fps, frame: localFrame});
  const c = interpolate(enterP, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const meta = MOCKUP_META[activeIdx] ?? MOCKUP_META[0];

  const renderMockup = (idx: number) => {
    switch (idx) {
      case 0:
        return (
          <div style={{height: 540, width: 1120}}>
            <FlashcardPaperMockup variant="front">
              <div style={{color: '#B91C1C', fontSize: 26, paddingLeft: 44}}>দ্রুত প্রশ্ন · স্টাডি ফ্ল্যাশকার্ড</div>
              <div style={{color: '#142336', fontSize: 46, lineHeight: 1.4, textAlign: 'center'}}>
                কোষের শক্তিঘর কাকে বলা হয়?
              </div>
              <div style={{color: '#475569', fontSize: 24, textAlign: 'center'}}>ইঙ্গিত: এখানে ATP রূপে শক্তি তৈরি হয়</div>
            </FlashcardPaperMockup>
          </div>
        );
      case 1:
        return (
          <LaptopDeviceMockup style={{height: 540, width: 1180}}>
            <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', padding: 48}}>
              <div style={{color: '#38BDF8', fontFamily: 'Consolas, monospace', fontSize: 28}}># Python 3 · ICT Demo</div>
              <div style={{color: '#FFFFFF', fontFamily: 'Consolas, monospace', fontSize: 44, marginTop: 18}}>
                print("স্বাগতম MUSE স্টুডিওতে!")
              </div>
              <div style={{color: '#6EE7B7', fontFamily: 'Consolas, monospace', fontSize: 30, marginTop: 22}}>
                &gt; স্বাগতম MUSE স্টুডিওতে!
              </div>
            </div>
          </LaptopDeviceMockup>
        );
      case 2:
        return (
          <ChalkboardFrameMockup style={{height: 540, width: 1240}}>
            <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', gap: 22}}>
              <div style={{color: '#FDE047', fontSize: 30}}>পিথাগোরাসের উপপাদ্য (ক্লাসরুম গ্রিনবোর্ড)</div>
              <MathFormula color="#FFFFFF" displayMode fontSize={62} tex="a^2 + b^2 = c^2" />
              <div style={{color: '#D1FAE5', fontSize: 26}}>সমকোণী ত্রিভুজের অতিভুজের বর্গ অপর দুই বাহুর বর্গের সমষ্টির সমান।</div>
            </div>
          </ChalkboardFrameMockup>
        );
      case 3:
        return (
          <NotebookPageMockup style={{height: 560, width: 1080}}>
            <div style={{color: '#B91C1C', fontSize: 28, marginBottom: 18}}>অধ্যায় ৪ · বাংলা ব্যাকরণ নোটবুক</div>
            <div style={{color: '#1E293B', fontSize: 40, lineHeight: 1.45}}>
              স্বরসন্ধি: বিদ্যা + আলয় = <span style={{color: '#047857'}}>বিদ্যালয়</span>
            </div>
            <div style={{color: '#334155', fontSize: 28, lineHeight: 1.65, marginTop: 24}}>
              • পাশাপাশি দুটি স্বরধ্বনির মিলনকে স্বরসন্ধি বলে।
              <br />• এখানে ‘আ’ + ‘আ’ মিলে একটি ‘আ’ (া) হয়েছে।
            </div>
          </NotebookPageMockup>
        );
      case 4:
        return (
          <OpenTextbookMockup
            leftPage={
              <div>
                <div style={{color: '#9A3412', fontSize: 24, marginBottom: 14}}>বাম পাতা · উদ্ভিদ কোষ</div>
                <div style={{color: '#1E293B', fontSize: 34, lineHeight: 1.45}}>
                  কোষ প্রাচীর ও ক্লোরোপ্লাস্ট থাকে, তাই উদ্ভিদ নিজেই খাদ্য তৈরি করতে পারে।
                </div>
              </div>
            }
            rightPage={
              <div>
                <div style={{color: '#0369A1', fontSize: 24, marginBottom: 14}}>ডান পাতা · প্রাণী কোষ</div>
                <div style={{color: '#1E293B', fontSize: 34, lineHeight: 1.45}}>
                  কোষ প্রাচীর ও ক্লোরোপ্লাস্ট থাকে না; কোষ গহ্বর তুলনামূলক ছোট হয়।
                </div>
              </div>
            }
            style={{height: 550, width: 1320}}
          />
        );
      case 5:
        return (
          <LabClipboardMockup style={{height: 560, width: 1040}}>
            <div style={{color: '#0F766E', fontSize: 26, marginBottom: 14}}>সায়েন্স ল্যাব অবজারভেশন শিট</div>
            <div style={{color: '#0F172A', fontSize: 38, lineHeight: 1.4, marginBottom: 24}}>
              পরীক্ষা ০১: অ্যাসিড ও ক্ষারের লিটমাস পরীক্ষা
            </div>
            <div style={{color: '#334155', fontSize: 27, lineHeight: 1.6}}>
              ✓ অ্যাসিড নীল লিটমাস পেপারকে <strong>লাল</strong> করে।
              <br />✓ ক্ষার লাল লিটমাস পেপারকে <strong>নীল</strong> করে।
            </div>
          </LabClipboardMockup>
        );
      case 6:
        return (
          <TabletMockup style={{height: 560, width: 1160}}>
            <div
              style={{
                alignItems: 'center',
                background: 'radial-gradient(ellipse at 50% 40%, #153E66 0%, #071729 80%)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                justifyContent: 'center',
                padding: 40,
                textAlign: 'center',
              }}
            >
              <div style={{color: '#38BDF8', fontSize: 26}}>আইপ্যাড / ট্যাবলেট মকআপ</div>
              <div style={{color: '#FFFFFF', fontSize: 48, marginTop: 14}}>ইন্টারেক্টিভ ম্যাপ ও ডেটা চার্ট ভিউ</div>
              <div style={{color: '#CFE5FA', fontSize: 26, marginTop: 14}}>
                যেকোনো ২.৫ডি ডায়াগ্রাম বা ম্যাপ ফ্লাইওভার এর ভেতরে বসানো যাবে।
              </div>
            </div>
          </TabletMockup>
        );
      case 7:
        return (
          <SmartphoneMockup style={{height: 610, width: 325}}>
            <div
              style={{
                alignItems: 'center',
                background: 'linear-gradient(170deg, #163B63 0%, #08172B 100%)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                justifyContent: 'center',
                padding: '64px 26px 40px',
                textAlign: 'center',
              }}
            >
              <div style={{color: '#F6C94E', fontSize: 20}}>৯:১৬ শর্টস প্রিভিউ</div>
              <div style={{color: '#FFFFFF', fontSize: 32, lineHeight: 1.35, marginTop: 14}}>
                ৬০ সেকেন্ডে বিজ্ঞানের মজার তথ্য!
              </div>
              <div style={{color: '#93C5FD', fontSize: 20, marginTop: 16}}>YouTube Shorts ও Reels মকআপ</div>
            </div>
          </SmartphoneMockup>
        );
      case 8:
        return (
          <StickyNoteBoardMockup
            notes={[
              {body: 'প্রথম সূত্র: জড়তার সূত্র — বল প্রয়োগ না করলে অবস্থা বদলায় না।', color: '#FEF08A', title: 'নিউটনের ১ম সূত্র'},
              {body: 'দ্বিতীয় সূত্র: F = ma — বল হলো ভর ও ত্বরণের গুণফল।', color: '#BBF7D0', title: 'নিউটনের ২য় সূত্র'},
              {body: 'তৃতীয় সূত্র: প্রতিটি ক্রিয়ার সমান ও বিপরীত প্রতিক্রিয়া আছে।', color: '#BAE6FD', title: 'নিউটনের ৩য় সূত্র'},
            ]}
            style={{height: 550, width: 1360}}
          />
        );
      case 9:
        return (
          <VintageNewspaperMockup
            body="দীর্ঘ সংগ্রামের পর আজ গণপরিষদে গৃহীত হলো স্বাধীন ভারতের সংবিধান। ২৬ জানুয়ারি ১৯৫০ থেকে এটি আনুষ্ঠানিকভাবে কার্যকর হতে যাচ্ছে, যা প্রতিটি নাগরিকের ন্যায়, স্বাধীনতা ও সাম্য নিশ্চিত করবে।"
            dateLine="২৬ নভেম্বর ১৯৪৯"
            headline="স্বাধীন ভারতের সংবিধান গৃহীত হলো"
            masthead="ঐতিহাসিক সংবাদ গেজেট"
            style={{height: 555, width: 1260}}
            subhead="গণপরিষদের ঐতিহাসিক অধিবেশনে নতুন যুগের সূচনা"
          />
        );
      case 10:
        return (
          <WhiteboardMarkerMockup style={{height: 540, width: 1240}}>
            <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 22, height: '100%', justifyContent: 'center'}}>
              <div style={{color: '#1D4ED8', fontSize: 30}}>দ্বিঘাত সমীকরণের সমাধান সূত্র (হোয়াইটবোর্ড)</div>
              <MathFormula color="#0F172A" displayMode fontSize={54} tex="x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}" />
              <div style={{color: '#475569', fontSize: 25}}>যেখানে a ≠ 0 এবং b² - 4ac হলো নিরূপক (Discriminant)।</div>
            </div>
          </WhiteboardMarkerMockup>
        );
      case 11:
        return (
          <AncientScrollMockup style={{height: 520, width: 1280}}>
            <div style={{color: '#78350F', fontSize: 26, marginBottom: 14, textAlign: 'center'}}>প্রাচীন ঐতিহাসিক পুঁথি · খ্রিস্টপূর্ব ৩য় শতাব্দী</div>
            <div style={{color: '#291507', fontSize: 46, lineHeight: 1.38, textAlign: 'center'}}>
              “অহিংসা পরম ধর্ম — সম্রাট অশোকের শিলালিপি”
            </div>
            <div style={{color: '#5C3414', fontSize: 26, lineHeight: 1.5, marginTop: 18, textAlign: 'center'}}>
              কলিঙ্গ যুদ্ধের পর সম্রাট অশোক শান্তি, সহিষ্ণুতা ও মানবকল্যাণের বাণী সারা উপমহাদেশে প্রচার করেন।
            </div>
          </AncientScrollMockup>
        );
      case 12:
        return (
          <ExamOMRSheetMockup
            examTitle="মাধ্যমিক জীবনবিজ্ঞান · অধ্যায় ১"
            filledIndex={2}
            options={['মাটি থেকে', 'পানি থেকে', 'বাতাসের CO₂ থেকে', 'সূর্যের আলো থেকে']}
            question="১. সালোকসংশ্লেষণে গ্লুকোজ তৈরির কার্বন মূলত কোন উৎস থেকে আসে?"
            style={{height: 555, width: 1180}}
          />
        );
      case 13:
        return (
          <BlueprintDraftMockup
            scaleLabel="SCALE 1:50 · PHYSICS CAD"
            sheetTitle="OHM'S LAW CIRCUIT BLUEPRINT"
            style={{height: 550, width: 1240}}
          >
            <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 22, height: '100%', justifyContent: 'center'}}>
              <div style={{color: '#93C5FD', fontSize: 26}}>ওহমের সূত্র — ইঞ্জিনিয়ারিং ব্লুপ্রিন্ট</div>
              <MathFormula color="#FFFFFF" displayMode fontSize={62} tex="V = I \times R" />
              <div style={{color: '#DBEAFE', fontSize: 26}}>বিভব প্রভেদ (V) = তড়িৎ প্রবাহ (I) × রোধ (R)</div>
            </div>
          </BlueprintDraftMockup>
        );
      case 14:
        return (
          <PolaroidPhotoMockup
            caption="রবীন্দ্রনাথ ঠাকুর (১৮৬১–১৯৪১)"
            subCaption="এশিয়ার প্রথম নোবেল বিজয়ী কবি · গীতাঞ্জলি (১৯১৩)"
            style={{height: 585, width: 640}}
          >
            <div
              style={{
                alignItems: 'center',
                background: 'radial-gradient(ellipse at 50% 35%, #1E3A5F 0%, #0A1628 80%)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                justifyContent: 'center',
                padding: 28,
                textAlign: 'center',
              }}
            >
              <div style={{color: '#F6C94E', fontSize: 64}}>✦</div>
              <div style={{color: '#FFFFFF', fontSize: 30, lineHeight: 1.4, marginTop: 12}}>
                “চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির...”
              </div>
            </div>
          </PolaroidPhotoMockup>
        );
      default:
        return (
          <BrowserWindowMockup
            style={{height: 550, width: 1260}}
            tabTitle="MUSE ফ্যাক্ট-চেক ও রিসার্চ"
            url="https://muse-edu.org/science/photosynthesis"
          >
            <div style={{padding: '44px 56px'}}>
              <div style={{color: '#38BDF8', fontSize: 22, marginBottom: 10}}>যাচাইকৃত তথ্য · NCERT / বিজ্ঞান</div>
              <div style={{color: '#FFFFFF', fontSize: 42, lineHeight: 1.3, marginBottom: 20}}>
                সালোকসংশ্লেষণ (Photosynthesis)
              </div>
              <div style={{color: '#CBD5E1', fontSize: 28, lineHeight: 1.55}}>
                সূর্যালোক ও ক্লোরোফিলের উপস্থিতিতে উদ্ভিদ কার্বন ডাই-অক্সাইড ও পানি থেকে শর্করা তৈরি করে এবং অক্সিজেন ত্যাগ করে।
              </div>
            </div>
          </BrowserWindowMockup>
        );
    }
  };

  const stepGroups = [
    ['ফ্ল্যাশকার্ড', 'ল্যাপটপ', 'গ্রিনবোর্ড', 'নোটবুক'],
    ['পাঠ্যবই', 'ক্লিপবোর্ড', 'ট্যাবলেট', 'স্মার্টফোন'],
    ['পিনবোর্ড', 'সংবাদপত্র', 'হোয়াইটবোর্ড', 'পুঁথি'],
    ['OMR শিট', 'ব্লুপ্রিন্ট', 'পোলারয়েড', 'ব্রাউজার'],
  ];

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      {enableSfx && selectedIndex < 0
        ? MOCKUP_META.map((m, i) =>
            i === 0 ? null : (
              <Sequence durationInFrames={12} from={Math.round(i * perItem)} key={m.code}>
                <Audio src={staticFile('sfx/card_flip.wav')} volume={0.32} />
              </Sequence>
            ),
          )
        : null}

      <StudioBackdrop frame={frame} gridStyle="dots" theme="cosmos" />
      <TitleBadge
        fontFamily={font}
        frame={frame}
        kicker={`MUSE MOCKUP GALLERY · ${toBanglaNum(activeIdx + 1)} / ১৬ (${meta.code})`}
        title={meta.name}
      />

      {/* Centered Active Mockup Stage */}
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          inset: 0,
          justifyContent: 'center',
          paddingTop: 54,
          position: 'absolute',
          opacity: c,
          transform: `translateY(${(1 - c) * 28}px) scale(${0.94 + c * 0.06})`,
        }}
      >
        {renderMockup(activeIdx)}
      </div>

      <StepProgressBar
        activeIndex={activeIdx % 4}
        fontFamily={font}
        frame={frame}
        steps={stepGroups[Math.floor(activeIdx / 4)] ?? stepGroups[0]}
      />
      <CinemaGrade vignette={0.28} />
    </AbsoluteFill>
  );
};
