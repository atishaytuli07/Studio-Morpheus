/* Whether the page transition (components/layout/PageCurtain) is running,
   so heavy work (home's liquid wordmark) can wait until the sheet has
   lifted instead of landing in the middle of it. */
let busy = false;
let waiting = [];

export const setCurtainBusy = (b) => {
  busy = b;
  if (!b) {
    waiting.forEach((fn) => fn());
    waiting = [];
  }
};

export const curtainIdle = () => (busy ? new Promise((r) => waiting.push(r)) : Promise.resolve());
