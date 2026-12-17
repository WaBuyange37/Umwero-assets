# Buyange E — an Umwero typeface (version 1.009)

Umwero is an original alphabet for Kinyarwanda created by **Kwizera Mugisha**: one sound, one sign.
Buyange E is its professional, open-source typeface, based on UMWEROalpha (2021).

| Family | Style | Files |
|---|---|---|
| Buyange E | Contrast (main) | `BuyangeE/BuyangeE-Regular.ttf / .otf / .woff2` |
| Buyange E Nib | Calligraphic nib | `BuyangeENib/BuyangeENib-Regular.ttf / .otf / .woff2` |
| Buyange E Soft | Rounded | `BuyangeESoft/BuyangeESoft-Regular.ttf / .otf / .woff2` |

- Designer: Kwizera Mugisha · Copyright 2026 EraEinstein
- Licence: SIL Open Font License 1.1 (`OFL.txt`): free to use, share, modify and embed
- 490 glyphs: every glyph of UMWEROalpha (2021), plus a space and an apostrophe
- Same line box as Arial: units per em 2048, ascender 1854, descender −434, line gap 67

## Typing

**1. Latin keys (works everywhere, same as 2021).** Type the key characters and the clusters form by themselves
(419 ligatures, registered under `ccmp`, `rlig`, `liga`, `clig` and `calt`, so they work in Microsoft Word even
with its ligature option off). Lowercase and uppercase letters give the same signs, so Caps Lock is not needed:

- vowels on their own Latin keys: A E I O U. The signs that used those keys moved: mb = `"` (or `` ` ``) · nk = `|` (or `\`) · pf = `}` (or `]`) · mv = `{` (or `[`) · nj = `:` (or `;`)
  (the 2021 keys still work too: A = `"` · E = `|` · I = `}` · O = `{` · U = `:`)
- consonants: their letter, lowercase or capital; L is written R (one sound, one sign)
- clusters: the converter rule. Uppercase the word, then match longest first (5 → 4 → 3 → 2 → 1 letters), e.g. NSHY → `QQ`, RW → `RGW`

**2. Private Use codes (new in 1.000, for keyboards).** Every vowel, sign and cluster also has its own code,
so a keyboard can send one code per sound:

| Range | Content |
|---|---|
| U+F100–U+F171 | 5 vowels, 26 signs, 81 clusters, `e` (see `Buyange_E_codes_letters.csv`); U+F143 unused (RL removed) |
| U+F180–U+F2FF | reserved: zero, tone and length marks, new clusters |
| U+F300–U+F794 | numbers, unchanged from 2021 (see `Buyange_E_codes_numbers.csv`) |

These codes are temporary. Umwero is listed in Unicode document L2/23-203 among scripts with no proposal yet;
it is **not** encoded in Unicode.

## Numbers

- Digits 1–9 are the ASCII keys `1`–`9`.
- Power marks have their own codes: ten U+F300, hundred U+F301, thousand U+F302, ten thousand U+F303,
  hundred thousand U+F304, million U+F305 … decillion U+F602.
- A mark followed by a digit forms one sign: **mark first, then digit**.
  700 = U+F301 + `7` → `hundred7`; 20 = U+F300 + `2` → `twenty`.
- Each mark + digit sign also has its own code (U+F606–U+F794).
- Not yet defined (design decisions for the author): zero, fractions, decimals, negative numbers.

### Code fixes in 1.000

Four 2021 code points were wrong and have been moved:

| Glyph | 2021 code (wrong) | 1.000 code |
|---|---|---|
| thousand7 | U+0718 (Syriac block) | U+F718 |
| tenBillion7 | U+0781 (Thaana block) | U+F781 |
| seventy | U+F7001 (outside the range) | U+F701 |
| eighty | U+F7002 (outside the range) | U+F702 |

## Changes

- 1.009: in Word and other word processors, signs typed with the punctuation keys (" | } { :) could not join the sign after them, because those apps cut text at punctuation before the font sees it (|W stayed two signs). The fonts now ALSO read the five consonants as LETTERS: MB = ", NK = |, PF = }, MV = {, NJ = : . So NKW = nkw, NNNKW = ntw, NNKW = nw, MBG = mbw, NJGW = njw, MVG = mvw, and every other join, work in every app. The punctuation keys still work exactly as before. convertToUmwero(text, { letters: true }) gives the all-letters form. Shapes and codes unchanged.
- 1.008: the W is now a clear round circle everywhere, kept on the SIDE where Kwizera drew it. (1) nkw and every sign with the stem W (nkw, nw, ntw, nyw, kw, tkw, skw, cyw, shkw, tsw ...): the stem runs up into the left wall of the circle, which hangs to the right with the same top as before. (2) gw and every sign with the bar W (gw, rgw, dgw, ngw, zgw, njw, mbw ...): a small circle hangs under the right end of the lower bar. Every other stroke is unchanged. Converter: mbw = mb + g sign (`"G`), nny = N + YY (`NYY`), new rule nty = NN + YY (`NNYY`).
- 1.007: KEYBOARD LAYOUT 2. Vowels now sit on their Latin keys (A E I O U); mb, nk, pf, mv, nj moved to " | } { : (or ` \ ] [ ; without Shift). Shapes, ligatures and codes are unchanged. Text typed for older versions needs converting once: swap the characters AEIOU"|}{: with "|}{:AEIOU (see convert_old_text.py).
- 1.006: nw joins into one sign, like ntw (keys NEW, code U+F172). Every older code stays the same.
- 1.005: big numbers join when typed in order (thousand + hundred + digit becomes one sign, e.g. 300 009); kerning re-measured so no two signs touch; glyph chart PDFs for every style (every sign large with its name and code).
- 1.004: optical kerning (about 5 000 pairs per style, so signs sit evenly); TrueType hinting in the .ttf for crisp small sizes on Windows.
- 1.003: RL cluster removed (it was not a real Umwero sign); its code U+F143 stays unused. ncy now uses the same sign as nky (KKK).
- 1.002: vowels on unshifted keys: A = ` (key left of 1), E = \, I = ], O = [, U = ;. Apostrophe ' stays an apostrophe.
- 1.001: clusters work in Word and other apps that switch ligatures off; lowercase a–z type the same signs as A–Z
  (the 2021 lowercase `e` sign keeps its code U+F171).
- 1.000: first release; Private Use codes for letters and clusters; four number codes fixed.

## Credits

Umwero script and design: Kwizera Mugisha. First Umwero computer font: UMWEROalpha (2021).
Virtual keyboard and Private Use advice: Craig Cornelius. Umwero Sans: Osmond Tshuma.
TS Umwero: Berke Demir. Umwero Uburezi: Oreen Yousuf. Handwritten Umwero book: Hakizimana Pacifique.

*Kwiga ni ubuntu. Ariko kurinda no kubungabunga ururimi rwacu bisaba ubushake bwacu.*
