import { useCallback, useEffect, useState } from "react";

import { LogoAssemble } from "./LogoAssemble";

const SRC = "/images/manvanta-logo-640.webp";
/** Set on <html> by the early script in __root.tsx on a visitor's first page of the session. */
export const LOGO_INTRO_ATTR = "data-logo-intro";

/**
 * Header logo. On the first page of a visit the logo assembles from powder in its own colours (once per
 * browser session); every other time, and with reduced motion, it is the plain logo image.
 */
export function HeaderLogo() {
  const [intro, setIntro] = useState(false);

  useEffect(() => {
    if (document.documentElement.hasAttribute(LOGO_INTRO_ATTR)) setIntro(true);
  }, []);

  const done = useCallback(() => {
    document.documentElement.removeAttribute(LOGO_INTRO_ATTR);
  }, []);

  if (intro) {
    return (
      <LogoAssemble
        variant="powder"
        src={SRC}
        onDone={done}
        className="w-[134px] md:w-[146px]"
      />
    );
  }

  return (
    <img
      src={SRC}
      alt="Manvanta Essentials"
      className="mv-header-logo h-11 w-auto md:h-12"
      width={1280}
      height={420}
    />
  );
}

/**
 * Runs before the page paints: marks the first public page of a session so the header logo starts hidden
 * and assembles instead of flashing first. Removes itself after 4.5 s in case the app never starts.
 */
export const LOGO_INTRO_SCRIPT = `(function(){try{var p=location.pathname;if(/^\\/(admin|auth|preview)(\\/|$)/.test(p))return;if(sessionStorage.getItem('mv-logo-intro'))return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;sessionStorage.setItem('mv-logo-intro','1');var d=document.documentElement;d.setAttribute('${LOGO_INTRO_ATTR}','');setTimeout(function(){d.removeAttribute('${LOGO_INTRO_ATTR}')},4500)}catch(e){}})();`;
