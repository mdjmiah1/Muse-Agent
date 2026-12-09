import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

/**
 * Loads the Bengali face and blocks rendering until it is ready.
 * If loading fails the render is cancelled — a silent fallback font would
 * break conjuncts (যুক্তাক্ষর) without anyone noticing.
 *
 * Tiro Bangla ships only a Regular weight: build hierarchy with size and
 * colour, do not set fontWeight 700 (the browser would fake-bold it).
 */
export const BANGLA_FONT = '"Tiro Bangla", "Noto Sans Bengali", serif';

export const useBanglaFont = (file = 'fonts/TiroBangla-Regular.ttf', family = 'Tiro Bangla') => {
  const [handle] = useState(() => delayRender(`Loading ${family}`));
  useEffect(() => {
    const face = new FontFace(family, `url(${staticFile(file)})`);
    face
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
        continueRender(handle);
      })
      .catch((err) => cancelRender(err));
  }, [family, file, handle]);
  return BANGLA_FONT;
};
