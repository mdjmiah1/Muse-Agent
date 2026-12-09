import React from 'react';

/**
 * 1. Realistic 3D Physical Study Index Card Mockup (Front or Back face).
 */
export const FlashcardPaperMockup: React.FC<{
  children: React.ReactNode;
  variant?: 'front' | 'back';
  padding?: string | number;
  style?: React.CSSProperties;
}> = ({children, padding = '46px 68px 44px', style, variant = 'front'}) => {
  const isFront = variant === 'front';
  const paperBg = isFront
    ? 'linear-gradient(162deg, #FFFDF8 0%, #FAF4E6 55%, #F2E9D5 100%)'
    : 'linear-gradient(162deg, #F7FDF9 0%, #ECF8F1 55%, #E0F2E8 100%)';
  const headerRuleColor = isFront ? 'rgba(225, 72, 72, 0.55)' : 'rgba(16, 163, 108, 0.58)';
  const ruledLineColor = isFront ? 'rgba(59, 130, 246, 0.14)' : 'rgba(16, 163, 108, 0.14)';

  return (
    <div
      style={{
        background: paperBg,
        border: '1.5px solid rgba(255, 255, 255, 0.85)',
        borderRadius: 24,
        boxShadow:
          'inset 0 2px 0 rgba(255,255,255,0.95), inset 0 -4px 10px rgba(120, 95, 55, 0.14), 0 28px 64px rgba(2, 8, 20, 0.55)',
        height: '100%',
        overflow: 'hidden',
        padding,
        position: 'relative',
        width: '100%',
        ...style,
      }}
    >
      <div
        style={{
          backgroundImage: `repeating-linear-gradient(to bottom, transparent 0px, transparent 50px, ${ruledLineColor} 50px, ${ruledLineColor} 52px)`,
          bottom: 24,
          left: 0,
          pointerEvents: 'none',
          position: 'absolute',
          right: 0,
          top: 118,
        }}
      />
      <div
        style={{
          borderBottom: `1.5px solid ${headerRuleColor}`,
          borderTop: `2.5px solid ${headerRuleColor}`,
          height: 7,
          left: 0,
          pointerEvents: 'none',
          position: 'absolute',
          right: 0,
          top: 108,
        }}
      />
      <div
        style={{
          alignItems: 'center',
          background: 'radial-gradient(circle at 35% 35%, #FDE68A 0%, #B45309 75%, #78350F 100%)',
          borderRadius: '50%',
          boxShadow: '0 2px 5px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.7)',
          display: 'flex',
          height: 36,
          justifyContent: 'center',
          left: 34,
          pointerEvents: 'none',
          position: 'absolute',
          top: 34,
          width: 36,
        }}
      >
        <div
          style={{
            background: '#0A1A2F',
            borderRadius: '50%',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.75)',
            height: 20,
            width: 20,
          }}
        />
      </div>
      <div
        style={{
          background: 'linear-gradient(125deg, rgba(255,255,255,0.45) 0%, transparent 45%, rgba(0,0,0,0.03) 100%)',
          inset: 0,
          pointerEvents: 'none',
          position: 'absolute',
        }}
      />
      <div style={{display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', position: 'relative', zIndex: 2}}>
        {children}
      </div>
    </div>
  );
};

/**
 * 2. Realistic Space-Gray Aluminum Laptop Device Mockup (for ICT / Code / Web / Map lessons).
 * Features matte dark bezel, top camera notch + subtle green LED, subtle screen glass glare,
 * brushed aluminum lower deck with thumb-notch, and soft desk contact shadow.
 */
export const LaptopDeviceMockup: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({children, style}) => (
  <div style={{display: 'flex', flexDirection: 'column', position: 'relative', ...style}}>
    {/* Upper Display Lid (Space-Gray Aluminum Outer Shell + Matte Black Bezel) */}
    <div
      style={{
        background: 'linear-gradient(160deg, #2D3748 0%, #111827 40%, #090D16 100%)',
        border: '2.5px solid #4B5563',
        borderBottom: 'none',
        borderRadius: '26px 26px 6px 6px',
        boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.25), 0 28px 64px rgba(0,0,0,0.65)',
        flex: 1,
        padding: '18px 18px 14px',
        position: 'relative',
      }}
    >
      {/* Top Camera Notch */}
      <div
        style={{
          alignItems: 'center',
          background: '#090D16',
          borderRadius: '0 0 12px 12px',
          display: 'flex',
          gap: 7,
          height: 22,
          justifyContent: 'center',
          left: '50%',
          position: 'absolute',
          top: 16,
          transform: 'translateX(-50%)',
          width: 118,
          zIndex: 6,
        }}
      >
        <span style={{background: '#1E293B', border: '1.5px solid #334155', borderRadius: '50%', height: 8, width: 8}} />
        <span style={{background: '#34D399', borderRadius: '50%', boxShadow: '0 0 6px #34D399', height: 4, width: 4}} />
      </div>

      {/* Inner Screen Viewport */}
      <div
        style={{
          background: '#0B1324',
          borderRadius: 14,
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          height: '100%',
          overflow: 'hidden',
          position: 'relative',
          width: '100%',
        }}
      >
        {children}

        {/* Subtle Diagonal Screen Glass Glare */}
        <div
          style={{
            background: 'linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 36%, transparent 37%)',
            inset: 0,
            pointerEvents: 'none',
            position: 'absolute',
            zIndex: 5,
          }}
        />
      </div>
    </div>

    {/* Brushed Aluminum Laptop Base / Keyboard Deck Lip */}
    <div
      style={{
        background: 'linear-gradient(180deg, #CBD5E1 0%, #94A3B8 45%, #475569 100%)',
        borderRadius: '4px 4px 18px 18px',
        boxShadow: '0 18px 36px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.85)',
        height: 24,
        marginLeft: -42,
        marginRight: -42,
        position: 'relative',
      }}
    >
      {/* Center Thumb-Opening Notch */}
      <div
        style={{
          background: 'linear-gradient(180deg, #64748B 0%, #94A3B8 100%)',
          borderRadius: '0 0 10px 10px',
          height: 9,
          left: '50%',
          position: 'absolute',
          top: 0,
          transform: 'translateX(-50%)',
          width: 150,
        }}
      />
    </div>
  </div>
);

/**
 * 3. Realistic Wooden-Frame Classroom Green Chalkboard Mockup (for Math / Physics Formulas).
 * Features deep slate-green surface with soft chalk-dust smudges, mitered warm oak wood frame,
 * and a bottom wooden chalk tray holding chalk sticks & a felt duster.
 */
export const ChalkboardFrameMockup: React.FC<{
  children: React.ReactNode;
  padding?: string | number;
  style?: React.CSSProperties;
}> = ({children, padding = '34px 44px', style}) => (
  <div
    style={{
      background: 'linear-gradient(145deg, #A96B37 0%, #7C471E 48%, #583012 100%)',
      borderRadius: 24,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.72), inset 0 2px 0 rgba(255, 224, 185, 0.45)',
      padding: 20,
      position: 'relative',
      ...style,
    }}
  >
    {/* Inner Slate-Green Chalkboard Surface */}
    <div
      style={{
        background: 'radial-gradient(ellipse at 48% 42%, #1D4B3A 0%, #14372B 58%, #0E281F 100%)',
        borderRadius: 12,
        boxShadow: 'inset 0 8px 24px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(0,0,0,0.35)',
        height: '100%',
        overflow: 'hidden',
        padding,
        position: 'relative',
        width: '100%',
      }}
    >
      {/* Subtle Chalk-Dust Cloud Smudges */}
      <div
        style={{
          background:
            'radial-gradient(circle at 22% 30%, rgba(255,255,255,0.06) 0%, transparent 38%), radial-gradient(circle at 76% 68%, rgba(255,255,255,0.05) 0%, transparent 42%)',
          inset: 0,
          pointerEvents: 'none',
          position: 'absolute',
        }}
      />

      <div style={{height: '100%', position: 'relative', zIndex: 2}}>{children}</div>
    </div>

    {/* Bottom Wooden Chalk Tray with Chalk Sticks & Felt Duster */}
    <div
      style={{
        alignItems: 'flex-end',
        background: 'linear-gradient(180deg, #9B5E2C 0%, #633716 100%)',
        borderRadius: '0 0 12px 12px',
        bottom: -14,
        boxShadow: '0 10px 22px rgba(0,0,0,0.55)',
        display: 'flex',
        gap: 18,
        height: 18,
        justifyContent: 'flex-end',
        left: 90,
        paddingRight: 44,
        position: 'absolute',
        right: 90,
      }}
    >
      {/* White Chalk Stick */}
      <div style={{background: '#F8FAFC', borderRadius: 3, height: 8, marginBottom: 10, transform: 'rotate(-1deg)', width: 58}} />
      {/* Yellow Chalk Stick */}
      <div style={{background: '#FDE047', borderRadius: 3, height: 8, marginBottom: 10, transform: 'rotate(2deg)', width: 46}} />
      {/* Wooden Felt Duster */}
      <div
        style={{
          background: 'linear-gradient(180deg, #C28246 0%, #8C5123 65%, #334155 66%, #1E293B 100%)',
          borderRadius: 5,
          boxShadow: '0 3px 6px rgba(0,0,0,0.45)',
          height: 22,
          marginBottom: 10,
          width: 96,
        }}
      />
    </div>
  </div>
);

/**
 * 4. Realistic Spiral Notebook Page Mockup (for Grammar, Definitions, Notes).
 * Features warm ivory ruled paper, red vertical margin line, and 11 metallic silver spiral rings.
 */
export const NotebookPageMockup: React.FC<{
  children: React.ReactNode;
  padding?: string | number;
  style?: React.CSSProperties;
}> = ({children, padding = '42px 58px 42px 118px', style}) => (
  <div
    style={{
      background: 'linear-gradient(165deg, #FFFDF7 0%, #FAF4E6 60%, #F2E9D6 100%)',
      borderRadius: '10px 24px 24px 10px',
      boxShadow:
        '6px 6px 0 #E5DBC6, 12px 12px 0 #D4C8B0, 0 28px 64px rgba(2, 8, 20, 0.58), inset 0 2px 0 rgba(255,255,255,0.9)',
      overflow: 'visible',
      padding,
      position: 'relative',
      ...style,
    }}
  >
    {/* Horizontal Ruled Notebook Lines */}
    <div
      style={{
        backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 52px, rgba(59, 130, 246, 0.16) 52px, rgba(59, 130, 246, 0.16) 54px)',
        borderRadius: '10px 24px 24px 10px',
        inset: 0,
        pointerEvents: 'none',
        position: 'absolute',
      }}
    />

    {/* Classic Double Red Left Margin Line */}
    <div
      style={{
        borderLeft: '2px solid rgba(225, 72, 72, 0.45)',
        borderRight: '1px solid rgba(225, 72, 72, 0.35)',
        bottom: 0,
        left: 92,
        pointerEvents: 'none',
        position: 'absolute',
        top: 0,
        width: 6,
      }}
    />

    {/* Metallic Silver Spiral Binding Rings along Left Spine */}
    <div
      style={{
        bottom: 30,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        left: -18,
        pointerEvents: 'none',
        position: 'absolute',
        top: 30,
      }}
    >
      {Array.from({length: 11}).map((_, i) => (
        <div key={i} style={{alignItems: 'center', display: 'flex'}}>
          <div
            style={{
              background: 'linear-gradient(180deg, #F8FAFC 0%, #94A3B8 55%, #475569 100%)',
              borderRadius: 99,
              boxShadow: '0 3px 6px rgba(0,0,0,0.45)',
              height: 12,
              width: 44,
              zIndex: 2,
            }}
          />
          <div
            style={{
              background: '#0A1A2F',
              borderRadius: '50%',
              boxShadow: 'inset 0 2px 3px rgba(0,0,0,0.7)',
              height: 16,
              marginLeft: -8,
              width: 16,
            }}
          />
        </div>
      ))}
    </div>

    <div style={{height: '100%', position: 'relative', zIndex: 2}}>{children}</div>
  </div>
);

/**
 * 5. Realistic Open Two-Page Textbook Spread Mockup (for Comparison, History, Literature, Definitions).
 * Features warm ivory left/right pages, 3D center spine crease shadow, layered page edges, and crimson ribbon bookmark.
 */
export const OpenTextbookMockup: React.FC<{
  leftPage: React.ReactNode;
  rightPage: React.ReactNode;
  style?: React.CSSProperties;
}> = ({leftPage, rightPage, style}) => (
  <div
    style={{
      background: 'linear-gradient(180deg, #3B281B 0%, #24170E 100%)',
      borderRadius: 22,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.72), inset 0 2px 0 rgba(255,220,185,0.2)',
      display: 'flex',
      padding: '16px 20px 22px',
      position: 'relative',
      ...style,
    }}
  >
    {/* Left Page */}
    <div
      style={{
        background: 'linear-gradient(90deg, #F4ECDC 0%, #FFFDF8 82%, #E8DFCE 100%)',
        borderRadius: '12px 4px 4px 12px',
        boxShadow: 'inset -18px 0 26px rgba(45, 30, 15, 0.16), -5px 5px 0 #DFD4BE, -10px 9px 0 #CBBDA4',
        flex: 1,
        overflow: 'hidden',
        padding: '38px 46px 34px 44px',
        position: 'relative',
      }}
    >
      {leftPage}
    </div>

    {/* Center Spine Crease */}
    <div
      style={{
        background: 'linear-gradient(90deg, rgba(25,15,5,0.38) 0%, rgba(25,15,5,0.12) 50%, rgba(25,15,5,0.38) 100%)',
        flexShrink: 0,
        width: 8,
      }}
    />

    {/* Right Page */}
    <div
      style={{
        background: 'linear-gradient(270deg, #F4ECDC 0%, #FFFDF8 82%, #E8DFCE 100%)',
        borderRadius: '4px 12px 12px 4px',
        boxShadow: 'inset 18px 0 26px rgba(45, 30, 15, 0.16), 5px 5px 0 #DFD4BE, 10px 9px 0 #CBBDA4',
        flex: 1,
        overflow: 'hidden',
        padding: '38px 44px 34px 46px',
        position: 'relative',
      }}
    >
      {rightPage}
    </div>

    {/* Crimson Satin Ribbon Bookmark peeking from top spine */}
    <div
      style={{
        background: 'linear-gradient(180deg, #DC2626 0%, #991B1B 100%)',
        boxShadow: '0 6px 14px rgba(0,0,0,0.45)',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)',
        height: 112,
        left: '50%',
        position: 'absolute',
        top: 6,
        transform: 'translateX(-50%)',
        width: 28,
        zIndex: 5,
      }}
    />
  </div>
);

/**
 * 6. Realistic Science Lab Clipboard Mockup (for Quizzes, Observations, Exam Traps).
 * Features warm matte hardwood board, metallic brushed-steel spring clip at top, and crisp white report sheet.
 */
export const LabClipboardMockup: React.FC<{
  children: React.ReactNode;
  padding?: string | number;
  style?: React.CSSProperties;
}> = ({children, padding = '56px 52px 40px', style}) => (
  <div
    style={{
      background: 'linear-gradient(155deg, #8B5A2B 0%, #633D1A 55%, #4A2C12 100%)',
      border: '2px solid rgba(255, 224, 185, 0.25)',
      borderRadius: 28,
      boxShadow: '0 32px 70px rgba(2, 8, 20, 0.72), inset 0 2px 0 rgba(255, 224, 185, 0.35)',
      padding: '34px 30px 30px',
      position: 'relative',
      ...style,
    }}
  >
    {/* Brushed Steel Top Spring Clip */}
    <div
      style={{
        alignItems: 'center',
        background: 'linear-gradient(180deg, #E2E8F0 0%, #94A3B8 55%, #475569 100%)',
        borderRadius: 14,
        boxShadow: '0 10px 22px rgba(0,0,0,0.5), inset 0 1px 0 #FFFFFF',
        display: 'flex',
        height: 54,
        justifyContent: 'center',
        left: '50%',
        position: 'absolute',
        top: -16,
        transform: 'translateX(-50%)',
        width: 250,
        zIndex: 6,
      }}
    >
      <div
        style={{
          background: '#1E293B',
          border: '3px solid #CBD5E1',
          borderRadius: 99,
          height: 22,
          width: 72,
        }}
      />
    </div>

    {/* Clipped White Lab Observation Paper */}
    <div
      style={{
        background: 'linear-gradient(170deg, #FFFFFF 0%, #F8FAFC 70%, #F1F5F9 100%)',
        borderRadius: 12,
        boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
        height: '100%',
        overflow: 'hidden',
        padding,
        position: 'relative',
        width: '100%',
      }}
    >
      {children}
    </div>
  </div>
);

/**
 * 7. Realistic Landscape Tablet / iPad Pro Frame Mockup (for Maps, Charts, Diagrams).
 */
export const TabletMockup: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({children, style}) => (
  <div
    style={{
      background: 'linear-gradient(155deg, #27272A 0%, #0F172A 50%, #09090B 100%)',
      border: '3px solid #52525B',
      borderRadius: 34,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.72), inset 0 2px 0 rgba(255,255,255,0.28)',
      padding: 20,
      position: 'relative',
      ...style,
    }}
  >
    {/* Front Camera Dot on Top Bezel */}
    <div
      style={{
        background: '#1E293B',
        border: '1.5px solid #475569',
        borderRadius: '50%',
        height: 9,
        left: '50%',
        position: 'absolute',
        top: 6,
        transform: 'translateX(-50%)',
        width: 9,
      }}
    />

    <div
      style={{
        background: '#091426',
        borderRadius: 20,
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
      }}
    >
      {children}
      {/* Subtle Screen Glare */}
      <div
        style={{
          background: 'linear-gradient(122deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.015) 38%, transparent 39%)',
          inset: 0,
          pointerEvents: 'none',
          position: 'absolute',
          zIndex: 5,
        }}
      />
    </div>
  </div>
);

/**
 * 8. Realistic Flagship Smartphone Mockup (for Shorts 9:16, App Demos, Mobile UI Lessons).
 */
export const SmartphoneMockup: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({children, style}) => (
  <div
    style={{
      background: 'linear-gradient(160deg, #3F3F46 0%, #18181B 50%, #09090B 100%)',
      border: '3.5px solid #71717A',
      borderRadius: 52,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.75), inset 0 2px 0 rgba(255,255,255,0.35)',
      padding: 14,
      position: 'relative',
      ...style,
    }}
  >
    {/* Dynamic Island Pill */}
    <div
      style={{
        background: '#000000',
        borderRadius: 99,
        height: 24,
        left: '50%',
        position: 'absolute',
        top: 24,
        transform: 'translateX(-50%)',
        width: 102,
        zIndex: 8,
      }}
    />

    <div
      style={{
        background: '#091426',
        borderRadius: 40,
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
      }}
    >
      {children}
      {/* Bottom Home Indicator */}
      <div
        style={{
          background: 'rgba(255,255,255,0.55)',
          borderRadius: 99,
          bottom: 10,
          height: 5,
          left: '50%',
          position: 'absolute',
          transform: 'translateX(-50%)',
          width: 112,
          zIndex: 8,
        }}
      />
    </div>
  </div>
);

/**
 * 9. Realistic Cork Pinboard & Colored Sticky Notes Mockup (for Key Takeaways, Revision, Summaries).
 */
export const StickyNoteBoardMockup: React.FC<{
  notes: Array<{title: string; body: string; color: string; rotate?: number}>;
  style?: React.CSSProperties;
}> = ({notes, style}) => (
  <div
    style={{
      background: 'linear-gradient(145deg, #8B5A2B 0%, #5E3A18 100%)',
      borderRadius: 24,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.72), inset 0 2px 0 rgba(255, 224, 185, 0.4)',
      padding: 20,
      position: 'relative',
      ...style,
    }}
  >
    {/* Corkboard Textured Surface */}
    <div
      style={{
        alignItems: 'center',
        background: 'radial-gradient(ellipse at 50% 45%, #C6935E 0%, #A97442 65%, #8D5D31 100%)',
        backgroundImage:
          'radial-gradient(rgba(70, 40, 15, 0.22) 1.5px, transparent 1.5px), radial-gradient(ellipse at 50% 45%, #C6935E 0%, #9E6B3B 100%)',
        backgroundSize: '18px 18px, 100% 100%',
        borderRadius: 12,
        boxShadow: 'inset 0 8px 24px rgba(0,0,0,0.45)',
        display: 'grid',
        gap: 34,
        gridTemplateColumns: `repeat(${Math.min(3, Math.max(1, notes.length))}, 1fr)`,
        height: '100%',
        padding: '44px 48px',
        width: '100%',
      }}
    >
      {notes.slice(0, 3).map((note, idx) => (
        <div
          key={note.title}
          style={{
            background: note.color,
            borderRadius: '4px 4px 16px 4px',
            boxShadow: '0 18px 34px rgba(25, 12, 0, 0.42), inset 0 -6px 14px rgba(0,0,0,0.06)',
            minHeight: 330,
            padding: '46px 30px 30px',
            position: 'relative',
            transform: `rotate(${note.rotate ?? (idx === 0 ? -2.2 : idx === 2 ? 2.1 : 0.8)}deg)`,
          }}
        >
          {/* Realistic Glossy Red/Blue Push-Pin */}
          <div
            style={{
              background: 'radial-gradient(circle at 35% 30%, #FCA5A5 0%, #DC2626 60%, #7F1D1D 100%)',
              borderRadius: '50%',
              boxShadow: '0 6px 10px rgba(0,0,0,0.45)',
              height: 26,
              left: '50%',
              position: 'absolute',
              top: 12,
              transform: 'translateX(-50%)',
              width: 26,
            }}
          />
          <div style={{color: '#1E293B', fontSize: 31, lineHeight: 1.25, marginBottom: 14}}>{note.title}</div>
          <div style={{color: '#334155', fontSize: 24, lineHeight: 1.48}}>{note.body}</div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * 10. Realistic Vintage Historical Newspaper / Gazette Mockup (for History, Civics, Timelines).
 */
export const VintageNewspaperMockup: React.FC<{
  masthead: string;
  dateLine: string;
  headline: string;
  subhead: string;
  body: string;
  style?: React.CSSProperties;
}> = ({body, dateLine, headline, masthead, style, subhead}) => (
  <div
    style={{
      background: 'linear-gradient(162deg, #F6ECD4 0%, #EADAB9 58%, #DCC79E 100%)',
      border: '1.5px solid #C4AD80',
      borderRadius: 12,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.72), inset 0 0 60px rgba(120, 82, 32, 0.22)',
      color: '#1F1A14',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      overflow: 'hidden',
      padding: '34px 54px 36px',
      position: 'relative',
      ...style,
    }}
  >
    {/* Classic Newspaper Masthead */}
    <div style={{borderBottom: '4px double #2C241B', paddingBottom: 14, textAlign: 'center'}}>
      <div style={{fontSize: 44, letterSpacing: 2}}>{masthead}</div>
      <div
        style={{
          borderTop: '1.5px solid #2C241B',
          color: '#4A3F32',
          display: 'flex',
          fontSize: 20,
          justifyContent: 'space-between',
          marginTop: 10,
          paddingTop: 6,
        }}
      >
        <span>বিশেষ ঐতিহাসিক সংস্করণ</span>
        <span>{dateLine}</span>
        <span>মূল্য: ১ আনা</span>
      </div>
    </div>

    {/* Bold Front-Page Headline */}
    <div style={{margin: '20px 0 14px', textAlign: 'center'}}>
      <div style={{color: '#14110D', fontSize: 54, lineHeight: 1.25}}>{headline}</div>
      <div style={{color: '#574A3A', fontSize: 28, marginTop: 10}}>{subhead}</div>
    </div>

    {/* Editorial Column Body */}
    <div
      style={{
        borderTop: '2px solid #2C241B',
        color: '#2B241C',
        fontSize: 27,
        lineHeight: 1.55,
        paddingTop: 18,
        textAlign: 'justify',
      }}
    >
      {body}
    </div>
  </div>
);

/**
 * 11. Realistic Modern Aluminum-Frame Glossy Whiteboard Mockup (for Math, Physics, Modern Classroom).
 * Features anodized silver frame, glossy dry-erase reflection, and bottom marker tray with red/blue/black markers & magnetic eraser.
 */
export const WhiteboardMarkerMockup: React.FC<{
  children: React.ReactNode;
  padding?: string | number;
  style?: React.CSSProperties;
}> = ({children, padding = '34px 46px', style}) => (
  <div
    style={{
      background: 'linear-gradient(155deg, #E2E8F0 0%, #94A3B8 52%, #64748B 100%)',
      borderRadius: 20,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.7), inset 0 2px 0 #FFFFFF',
      padding: 16,
      position: 'relative',
      ...style,
    }}
  >
    {/* Glossy White Dry-Erase Surface */}
    <div
      style={{
        background: 'linear-gradient(160deg, #FFFFFF 0%, #F8FAFC 65%, #F1F5F9 100%)',
        borderRadius: 10,
        boxShadow: 'inset 0 4px 14px rgba(15, 23, 42, 0.12)',
        height: '100%',
        overflow: 'hidden',
        padding,
        position: 'relative',
        width: '100%',
      }}
    >
      {/* Subtle Diagonal Dry-Erase Gloss Reflection */}
      <div
        style={{
          background: 'linear-gradient(122deg, rgba(255,255,255,0.75) 0%, transparent 32%, rgba(148,163,184,0.06) 100%)',
          inset: 0,
          pointerEvents: 'none',
          position: 'absolute',
        }}
      />
      <div style={{height: '100%', position: 'relative', zIndex: 2}}>{children}</div>
    </div>

    {/* Bottom Aluminum Marker Tray with 3 Colored Markers & Magnetic Duster */}
    <div
      style={{
        alignItems: 'flex-end',
        background: 'linear-gradient(180deg, #CBD5E1 0%, #64748B 100%)',
        borderRadius: '0 0 10px 10px',
        bottom: -14,
        boxShadow: '0 10px 22px rgba(0,0,0,0.45)',
        display: 'flex',
        gap: 14,
        height: 18,
        justifyContent: 'flex-end',
        left: 110,
        paddingRight: 42,
        position: 'absolute',
        right: 110,
      }}
    >
      {/* Black, Blue, Red Whiteboard Markers */}
      {[
        {body: '#F8FAFC', cap: '#0F172A'},
        {body: '#F8FAFC', cap: '#2563EB'},
        {body: '#F8FAFC', cap: '#DC2626'},
      ].map((m, i) => (
        <div
          key={i}
          style={{
            background: `linear-gradient(90deg, ${m.cap} 0%, ${m.cap} 28%, ${m.body} 29%, ${m.body} 100%)`,
            border: '1px solid rgba(15,23,42,0.2)',
            borderRadius: 4,
            boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
            height: 11,
            marginBottom: 9,
            width: 74,
          }}
        />
      ))}
      {/* Magnetic Eraser */}
      <div
        style={{
          background: 'linear-gradient(180deg, #2563EB 0%, #1D4ED8 60%, #1E293B 61%, #0F172A 100%)',
          borderRadius: 6,
          boxShadow: '0 3px 6px rgba(0,0,0,0.4)',
          height: 22,
          marginBottom: 9,
          width: 92,
        }}
      />
    </div>
  </div>
);

/**
 * 12. Realistic Ancient Parchment Scroll / Manuscript Mockup (for Ancient History, Literature, Epics).
 * Features ornate dark-wood rollers with golden end-caps and aged sepia parchment paper.
 */
export const AncientScrollMockup: React.FC<{
  children: React.ReactNode;
  padding?: string | number;
  style?: React.CSSProperties;
}> = ({children, padding = '42px 72px', style}) => (
  <div style={{alignItems: 'center', display: 'flex', position: 'relative', ...style}}>
    {/* Left Wooden Roller */}
    <div
      style={{
        background: 'linear-gradient(90deg, #451A03 0%, #92400E 45%, #451A03 100%)',
        borderRadius: 16,
        boxShadow: '0 20px 44px rgba(0,0,0,0.65)',
        height: '108%',
        position: 'relative',
        width: 38,
        zIndex: 3,
      }}
    >
      <div style={{background: 'linear-gradient(90deg, #B45309, #FDE047, #B45309)', borderRadius: 10, height: 22, left: -5, position: 'absolute', top: -12, width: 48}} />
      <div style={{background: 'linear-gradient(90deg, #B45309, #FDE047, #B45309)', borderRadius: 10, bottom: -12, height: 22, left: -5, position: 'absolute', width: 48}} />
    </div>

    {/* Aged Parchment Body */}
    <div
      style={{
        background: 'linear-gradient(90deg, #C8AA76 0%, #F4E4C1 12%, #FAF0D7 50%, #F4E4C1 88%, #C8AA76 100%)',
        borderBottom: '3px solid #9A7B4F',
        borderTop: '3px solid #9A7B4F',
        boxShadow: '0 28px 64px rgba(2, 8, 20, 0.72), inset 0 0 46px rgba(120, 75, 25, 0.28)',
        flex: 1,
        height: '92%',
        marginLeft: -8,
        marginRight: -8,
        overflow: 'hidden',
        padding,
        position: 'relative',
      }}
    >
      {/* Decorative Double Inner Border */}
      <div
        style={{
          border: '2px solid rgba(120, 68, 24, 0.35)',
          borderRadius: 6,
          inset: 16,
          pointerEvents: 'none',
          position: 'absolute',
        }}
      />
      <div style={{display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', position: 'relative', zIndex: 2}}>
        {children}
      </div>
    </div>

    {/* Right Wooden Roller */}
    <div
      style={{
        background: 'linear-gradient(90deg, #451A03 0%, #92400E 45%, #451A03 100%)',
        borderRadius: 16,
        boxShadow: '0 20px 44px rgba(0,0,0,0.65)',
        height: '108%',
        position: 'relative',
        width: 38,
        zIndex: 3,
      }}
    >
      <div style={{background: 'linear-gradient(90deg, #B45309, #FDE047, #B45309)', borderRadius: 10, height: 22, left: -5, position: 'absolute', top: -12, width: 48}} />
      <div style={{background: 'linear-gradient(90deg, #B45309, #FDE047, #B45309)', borderRadius: 10, bottom: -12, height: 22, left: -5, position: 'absolute', width: 48}} />
    </div>
  </div>
);

/**
 * 13. Realistic Board Exam OMR Answer Sheet Mockup (for MCQ Quizzes & Board Exam Prep).
 * Features authentic OMR registration corner marks, exam header, and fillable ক/খ/গ/ঘ bubbles.
 */
export const ExamOMRSheetMockup: React.FC<{
  examTitle: string;
  question: string;
  options: string[];
  filledIndex?: number;
  style?: React.CSSProperties;
}> = ({examTitle, filledIndex = 2, options, question, style}) => {
  const labels = ['ক', 'খ', 'গ', 'ঘ'];
  return (
    <div
      style={{
        background: 'linear-gradient(168deg, #FFFFFF 0%, #F8FAFC 70%, #F1F5F9 100%)',
        border: '2px solid #CBD5E1',
        borderRadius: 16,
        boxShadow: '0 30px 68px rgba(2, 8, 20, 0.68)',
        color: '#0F172A',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '34px 48px',
        position: 'relative',
        ...style,
      }}
    >
      {/* OMR Optical Scanner Corner Registration Squares */}
      {[
        {left: 16, top: 16},
        {right: 16, top: 16},
        {bottom: 16, left: 16},
        {bottom: 16, right: 16},
      ].map((pos, i) => (
        <div key={i} style={{background: '#0F172A', height: 14, position: 'absolute', width: 14, ...pos}} />
      ))}

      {/* Official OMR Top Header */}
      <div
        style={{
          alignItems: 'center',
          borderBottom: '2.5px solid #0F172A',
          display: 'flex',
          justifyContent: 'space-between',
          paddingBottom: 14,
        }}
      >
        <div>
          <div style={{color: '#1D4ED8', fontSize: 22}}>বোর্ড পরীক্ষা · OMR উত্তরপত্র</div>
          <div style={{fontSize: 32, marginTop: 2}}>{examTitle}</div>
        </div>
        <div style={{border: '1.5px solid #334155', borderRadius: 8, fontSize: 20, padding: '6px 16px'}}>সেট কোড: ক</div>
      </div>

      {/* Question Text */}
      <div style={{color: '#0F172A', fontSize: 34, lineHeight: 1.4, margin: '18px 0'}}>{question}</div>

      {/* OMR Bubbles Grid */}
      <div style={{display: 'grid', gap: 18, gridTemplateColumns: '1fr 1fr'}}>
        {options.slice(0, 4).map((opt, idx) => {
          const isFilled = idx === filledIndex;
          return (
            <div
              key={opt}
              style={{
                alignItems: 'center',
                background: isFilled ? 'rgba(16, 185, 129, 0.14)' : '#F8FAFC',
                border: `2px solid ${isFilled ? '#059669' : '#CBD5E1'}`,
                borderRadius: 14,
                display: 'flex',
                gap: 18,
                padding: '14px 20px',
              }}
            >
              <div
                style={{
                  alignItems: 'center',
                  background: isFilled ? '#0F172A' : '#FFFFFF',
                  border: `2.5px solid ${isFilled ? '#0F172A' : '#475569'}`,
                  borderRadius: '50%',
                  color: isFilled ? '#FFFFFF' : '#0F172A',
                  display: 'flex',
                  flexShrink: 0,
                  fontSize: 22,
                  height: 44,
                  justifyContent: 'center',
                  width: 44,
                }}
              >
                {labels[idx]}
              </div>
              <div style={{fontSize: 25, lineHeight: 1.3}}>{opt}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * 14. Realistic Engineering Blueprint Drafting Sheet Mockup (for Geometry, Physics, Circuits, Exploded Views).
 */
export const BlueprintDraftMockup: React.FC<{
  children: React.ReactNode;
  sheetTitle?: string;
  scaleLabel?: string;
  style?: React.CSSProperties;
}> = ({children, scaleLabel = 'SCALE 1:100 · MUSE CAD', sheetTitle = 'TECHNICAL DIAGRAM', style}) => (
  <div
    style={{
      background: 'linear-gradient(155deg, #0D3B78 0%, #092B5C 60%, #061E42 100%)',
      border: '2px solid rgba(191, 219, 254, 0.72)',
      borderRadius: 10,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.75)',
      overflow: 'hidden',
      padding: 26,
      position: 'relative',
      ...style,
    }}
  >
    {/* Fine Technical White Blueprint Grid */}
    <div
      style={{
        backgroundImage:
          'linear-gradient(rgba(191,219,254,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(191,219,254,0.14) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
        inset: 0,
        pointerEvents: 'none',
        position: 'absolute',
      }}
    />

    {/* Inner CAD Border Frame */}
    <div
      style={{
        border: '1.5px solid rgba(191, 219, 254, 0.65)',
        height: '100%',
        padding: '28px 36px 64px',
        position: 'relative',
        width: '100%',
        zIndex: 2,
      }}
    >
      {children}

      {/* Bottom-Right Technical Title Block */}
      <div
        style={{
          background: 'rgba(6, 26, 56, 0.88)',
          borderLeft: '1.5px solid rgba(191, 219, 254, 0.65)',
          borderTop: '1.5px solid rgba(191, 219, 254, 0.65)',
          bottom: 0,
          color: '#DBEAFE',
          fontFamily: 'Consolas, monospace',
          padding: '8px 18px',
          position: 'absolute',
          right: 0,
          textAlign: 'right',
        }}
      >
        <div style={{fontSize: 18}}>{sheetTitle}</div>
        <div style={{color: '#93C5FD', fontSize: 13, marginTop: 2}}>{scaleLabel}</div>
      </div>
    </div>
  </div>
);

/**
 * 15. Realistic Polaroid Photo Frame with Translucent Scotch Tape (for Biographies, History, Geography).
 */
export const PolaroidPhotoMockup: React.FC<{
  children: React.ReactNode;
  caption: string;
  subCaption?: string;
  rotate?: number;
  style?: React.CSSProperties;
}> = ({caption, children, rotate = -1.8, style, subCaption}) => (
  <div
    style={{
      background: 'linear-gradient(165deg, #FFFFFF 0%, #F8F6F0 70%, #EFECE3 100%)',
      borderRadius: 8,
      boxShadow: '0 30px 66px rgba(2, 8, 20, 0.7), inset 0 1px 0 #FFFFFF',
      display: 'flex',
      flexDirection: 'column',
      padding: '26px 26px 32px',
      position: 'relative',
      transform: `rotate(${rotate}deg)`,
      ...style,
    }}
  >
    {/* Translucent Matte Scotch Tape at Top Center */}
    <div
      style={{
        background: 'rgba(255, 252, 235, 0.45)',
        borderLeft: '2px dashed rgba(255,255,255,0.4)',
        borderRight: '2px dashed rgba(255,255,255,0.4)',
        boxShadow: '0 4px 10px rgba(0,0,0,0.18)',
        height: 40,
        left: '50%',
        position: 'absolute',
        top: -20,
        transform: 'translateX(-50%) rotate(2deg)',
        width: 150,
        zIndex: 4,
      }}
    />

    {/* Photo Viewport */}
    <div
      style={{
        background: '#0F172A',
        border: '1px solid rgba(0,0,0,0.14)',
        borderRadius: 4,
        flex: 1,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {children}
    </div>

    {/* Handwritten-Style Polaroid Bottom Caption */}
    <div style={{marginTop: 20, textAlign: 'center'}}>
      <div style={{color: '#1E293B', fontSize: 32, lineHeight: 1.25}}>{caption}</div>
      {subCaption ? <div style={{color: '#64748B', fontSize: 21, marginTop: 4}}>{subCaption}</div> : null}
    </div>
  </div>
);

/**
 * 16. Realistic Modern Web Browser Window Mockup (for ICT, Research, Fact-Checks, Web Lessons).
 */
export const BrowserWindowMockup: React.FC<{
  url?: string;
  tabTitle?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({children, style, tabTitle = 'MUSE জ্ঞানকোষ', url = 'https://muse-edu.org/lesson'}) => (
  <div
    style={{
      background: '#0F172A',
      border: '2px solid rgba(148, 163, 184, 0.4)',
      borderRadius: 22,
      boxShadow: '0 32px 72px rgba(2, 8, 20, 0.72)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      ...style,
    }}
  >
    {/* Top Browser Chrome: Traffic Lights + Tab + URL Address Bar */}
    <div
      style={{
        alignItems: 'center',
        background: 'linear-gradient(180deg, #1E293B 0%, #0F172A 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
        display: 'flex',
        gap: 20,
        padding: '14px 22px',
      }}
    >
      <div style={{display: 'flex', gap: 9}}>
        <span style={{background: '#FB7185', borderRadius: '50%', height: 13, width: 13}} />
        <span style={{background: '#F6C94E', borderRadius: '50%', height: 13, width: 13}} />
        <span style={{background: '#34D399', borderRadius: '50%', height: 13, width: 13}} />
      </div>

      {/* Active Tab Pill */}
      <div
        style={{
          background: 'rgba(56, 189, 248, 0.16)',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          borderRadius: 10,
          color: '#E0F2FE',
          fontSize: 19,
          padding: '5px 18px',
        }}
      >
        {tabTitle}
      </div>

      {/* URL Address Bar */}
      <div
        style={{
          alignItems: 'center',
          background: 'rgba(2, 6, 23, 0.72)',
          border: '1px solid rgba(255,255,255,0.14)',
          borderRadius: 99,
          color: '#94A3B8',
          display: 'flex',
          flex: 1,
          fontFamily: 'Consolas, monospace',
          fontSize: 18,
          gap: 10,
          padding: '6px 18px',
        }}
      >
        <span style={{color: '#34D399'}}>🔒</span>
        <span>{url}</span>
      </div>
    </div>

    {/* Browser Content Area */}
    <div style={{flex: 1, overflow: 'hidden', position: 'relative'}}>{children}</div>
  </div>
);


