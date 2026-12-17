/**
 * convertToUmwero — Latin Kinyarwanda → Umwero keys, keyboard LAYOUT 2 (Dec 2026)
 * Works with Buyange E 1.007+ and Umwero Sans v004+ (same keys, same joins).
 *
 * LETTERS mode (Buyange E 1.009+ / Umwero Sans v006+): Word and other word processors cut text at
 * punctuation, so a sign typed with " | } { : cannot join the sign after it there (|W stays two signs).
 * From 1.009 the fonts also read the LETTERS:  MB = "   NK = |   PF = }   MV = {   NJ = :
 * so  NKW = nkw, NNNKW = ntw, NNKW = nw, MBG = mbw, NJGW = njw ... join everywhere.
 * Use convertToUmwero(text, { letters: true }) for text that goes into Word, Docs, email, etc.
 *
 * Layout 2: the vowels sit on their own Latin keys.
 *   a = A   e = E   i = I   o = O   u = U
 *   mb = "  nk = |  pf = }  mv = {  nj = :     (without Shift: ` \ ] [ ;)
 *
 * Rule: uppercase the text, then match greedily, longest first (5 → 4 → 3 → 2 → 1 letters).
 * L → R (R and L are one sound, one sign).   Umwero © Kwizera Mugisha
 */

const VOWELS = { A: 'A', E: 'E', I: 'I', O: 'O', U: 'U' };

const MAP = {
  // 5 letters
  NSHYW: 'QQKW', MYYEW: 'MYY|W',
  // 4 letters
  NSHW: 'HHHKW', NSHY: 'QQ',
  // 3 letters
  NCW: 'CCKW', NKW: '|W', MFW: 'FFK', MFY: 'FFKK', NSH: 'HHH', PFW: '}K',
  PFY: '}KK', SHW: 'HHKW', SHY: 'Q', NDW: 'NDGW', NDY: 'NDL', NGW: 'NGW',
  NTW: 'NN|W', NNY: 'NYY', NTY: 'NNYY', NYY: 'NYY', NZW: 'NZGW', MVW: '{G', MVY: '{L',
  MPY: 'PPKK', MBW: '"G', MBY: '"L', TSW: 'XKW', NJW: ':GW', NJY: 'LL',
  NCY: 'KKK', ZGW: 'ZGW', MYW: 'MYY|W', NYW: 'YY|W', NKY: 'KKK', NSW: 'SSKW',
  NSY: 'SSKK',
  // 2 letters
  NC: 'CC', NK: '|', MF: 'FF', SH: 'HH', PF: '}', MB: '"',
  ND: 'ND', NG: 'NG', NT: 'NN', NZ: 'NZ', MV: '{', MP: 'MM',
  NS: 'SS', NJ: ':', NY: 'YY', TS: 'X', CY: 'KK', BY: 'BBL',
  BW: 'BBG', RY: 'DL', DW: 'DGW', GW: 'GW', JW: 'JGW', KY: 'KK',
  KW: 'KW', JY: 'L', MW: 'M|', MY: 'MYY', NW: 'N|W', RW: 'RGW',
  SY: 'SKK', SW: 'SKW', TW: 'TKW', TY: 'TKK', VW: 'VG', VY: 'VL',
  ZW: 'ZGW', CW: 'CKW', FW: 'FK', FY: 'FKK', PW: 'PK', PY: 'PKK',
};

const MAX_LEN = 5;

/** Convert one Latin word (letters only) to Umwero keys. */
export function convertWord(word) {
  const w = word.toUpperCase();
  let out = '';
  let i = 0;
  while (i < w.length) {
    let matched = false;
    for (let n = MAX_LEN; n >= 2; n--) {
      const chunk = w.slice(i, i + n);
      if (chunk.length === n && MAP[chunk]) { out += MAP[chunk]; i += n; matched = true; break; }
    }
    if (!matched) {
      const c = w[i];
      out += VOWELS[c] ?? (c === 'L' ? 'R' : c);
      i += 1;
    }
  }
  return out;
}

/** Convert a whole text: letters are converted; spaces, digits, . , ? and apostrophes are kept. */
export function convertToUmwero(text, { letters = false } = {}) {
  const keys = text.replace(/[A-Za-z]+/g, convertWord);
  return letters ? toLetters(keys) : keys;
}

/** Key text → the all-letters form (needs Buyange E 1.009+ / Umwero Sans v006+). Same signs, joins in every app. */
export function toLetters(keys) {
  const L = { '"': 'MB', '|': 'NK', '}': 'PF', '{': 'MV', ':': 'NJ' };
  return [...keys].map((ch) => L[ch] ?? ch).join('');
}

/** One-time helper: key text typed for the OLD layout 1 → layout 2 (swaps A E I O U with " | } { :). */
export function layout1ToLayout2(keys) {
  const from = 'AEIOUaeiou"|}{:', to = '"|}{:"|}{:AEIOU';
  return [...keys].map((ch) => { const i = from.indexOf(ch); return i < 0 ? ch : to[i]; }).join('');
}

export default convertToUmwero;
