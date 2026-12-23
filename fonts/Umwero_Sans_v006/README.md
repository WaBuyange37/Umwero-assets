# Umwero Sans — version 0.006 (v006)

Umwero Sans was designed by **Osmond Tshuma** from Umwero sketches by **Kwizera Mugisha**, creator of the Umwero alphabet for Kinyarwanda.
v002 completed Osmond's font (2026) so it types exactly like Buyange E. Osmond's drawn shapes are kept as he made them.

Umwero © Kwizera Mugisha · Umwero Sans design © Osmond Tshuma

## Files
- UmweroSans/UmweroSans-Regular.ttf — install this one (Windows, Ubuntu, macOS; hinted for small sizes)
- UmweroSans/UmweroSans-Regular.otf — for design apps
- UmweroSans/UmweroSans-Regular.woff2 — for websites
- Umwero_Sans_v006_Glyphs.pdf — every sign large with its name and code
- Umwero_Word_Examples.pdf — words in Umwero Sans beside Buyange E
- Umwero_Sans_codes_letters.csv / Umwero_Sans_codes_numbers.csv — key and code of every sign

## Typing
Same keys as Buyange E and the Umwero converter. Small and capital letters give the same sign, so Caps Lock is not needed.
Vowels on their own Latin keys: A E I O U. mb = " (or `), nk = | (or \), pf = } (or ]), mv = { (or [), nj = : (or ;).
Clusters (nshy, ndw, rgw …) join into one sign automatically, also in Word and ONLYOFFICE.

## What is new in v006
- Same as Buyange E 1.009: in Word and other word processors, signs typed with the punctuation keys (" | } { :) could not join the sign after them, because those apps cut text at punctuation before the font sees it (|W stayed two signs). The fonts now ALSO read the five consonants as LETTERS: MB = ", NK = |, PF = }, MV = {, NJ = : . So NKW = nkw, NNNKW = ntw, NNKW = nw, MBG = mbw, NJGW = njw, MVG = mvw, and every other join, work in every app. The punctuation keys still work exactly as before. convertToUmwero(text, { letters: true }) gives the all-letters form. Shapes and codes unchanged.

## What was new in v005
- rw (RGW) is wider, as Kwizera asked: the R loop moves right on a longer arm, and the two GW bars and the little circle move with it. Nothing else in Osmond Tshuma's design changed.
- Converter: mbw = `"G`, nny = `NYY`, nty = `NNYY` (new rule).

## What was new in v004
- Keyboard layout 2, same as Buyange E 1.007: vowels on their Latin keys; mb, nk, pf, mv, nj on " | } { :. Shapes unchanged.

## What was new in v003
- nw joins into one sign, like ntw (keys NEW, code U+F172), built from Osmond's own N and E_W.
- rw (RGW) redrawn as one sign, learning from Buyange E: R is wider (his loop sits on a longer arm), its tail sweeps down to the left through his two GW bars, which sit lower than the arm, with a little circle at the end of the lower bar.
- NY family redrawn after Buyange E: ny (YY) starts with an oblique line rising to a sharp, taller apex, then a diagonal into a smaller, lower bowl, with the bar to the right now lower. In nny/nty (N+YY, NN+YY) N's middle bar runs on and rises into that apex; in my and myw the line leaves M at its centre. nyw follows the same YY. All at Osmond's stroke weights.

## What was new in v002
- All keys remapped to the Buyange E / converter mapping.
- 11 missing clusters built from Osmond's own strokes: ND, NDGW, NDL, NZGW, RGW, NYY, NNYY, BBL, UGW (NJW), HHHKW (NSHW), JJ.
- sw fixed (Osmond's sw carried the sh slash, so Ruswezi read as Rushwezi).
- RL removed (it is not an Umwero sign).
- Full Umwero numbers: digits, tens to trillions marks, and combined numerals, same codes as Buyange E (U+F300–F794).
- Letters at U+F100+ (Private Use Area), same codes as Buyange E.
- Space, apostrophe, optical kerning (about 8 000 pairs), TrueType hinting.

## Licence
Umwero Sans v006 is released under the **SIL Open Font License, Version 1.1 (OFL-1.1)**.

See [OFL.txt](OFL.txt) for the complete licence text. The original creator and type designer credits above are retained.

Umwero is listed in Unicode document L2/23-203 among scripts that have not yet submitted a proposal; it is not encoded in Unicode yet.
