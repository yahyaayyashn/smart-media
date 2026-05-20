export const USE_DUMMY = true;
// Set to false to use real backend API

export const DUMMY_DELAY_MS = 400;

export const delay = (ms: number = DUMMY_DELAY_MS) =>
  new Promise((resolve) => setTimeout(resolve, ms));
