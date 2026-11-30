/* A label written in Devanagari is Hindi: marked lang="hi" so screen
   readers pronounce it and the CSS gives it a Devanagari face, with no
   letter-spacing (tracking breaks the joined letters apart). */
export const langOf = (text) => (/[\u0900-\u097F]/.test(String(text)) ? "hi" : undefined);
