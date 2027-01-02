// The browser the tests run in: BROWSER=chromium (default), firefox or webkit (Safari's engine).
// PAGE_SCRIPT=file.js runs a script in every page before the app starts, the way some browsers
// (DuckDuckGo, for one) add their own protections to a page.
import { createRequire } from 'node:module';

const playwright = createRequire(import.meta.url)('playwright');
export const name = process.env.BROWSER || 'chromium';

// Playwright's WebKit has no pretend microphone, so give it a quiet tone.
const pretendMicrophone = () => {
  if (!window.MediaDevices) return;
  MediaDevices.prototype.getUserMedia = async () => {
    const ctx = new AudioContext();
    const tone = new OscillatorNode(ctx, { frequency: 220 });
    const gain = new GainNode(ctx, { gain: 0.3 });
    const out = ctx.createMediaStreamDestination();
    tone.connect(gain).connect(out);
    tone.start();
    return out.stream;
  };
};

export const browserType = {
  // secureHost: an address other than localhost that may use what needs https.
  async launch({ secureHost, ...own } = {}) {
    if (name !== 'chromium') delete own.args;
    if (name === 'firefox') own.firefoxUserPrefs = { 'media.navigator.streams.fake': !process.env.REAL_SOUND, 'media.navigator.permission.disabled': true, 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0, ...(secureHost && { 'dom.securecontext.allowlist': secureHost }) };
    const browser = await playwright[name].launch(own);
    const newContext = browser.newContext.bind(browser);
    browser.newContext = async (settings = {}) => {
      const fit = { ...settings };
      if (name !== 'chromium') delete fit.permissions;
      if (name === 'firefox') delete fit.isMobile;
      const context = await newContext(fit);
      if (name === 'webkit') await context.addInitScript(pretendMicrophone);
      if (process.env.PAGE_SCRIPT) await context.addInitScript({ path: process.env.PAGE_SCRIPT });
      return context;
    };
    return browser;
  },
};
