"""Convert Umwero key text typed for the OLD keyboard (Buyange E up to 1.006, Umwero Sans up to v003,
UMWEROalpha) to keyboard layout 2 (Buyange E 1.007+, Umwero Sans v004+).
Usage:  python3 convert_old_text.py old.txt > new.txt
Only these characters change:  A E I O U " | } { :   (upper and lower case letters)."""
import sys
T = str.maketrans('AEIOUaeiou"|}{:', '"|}{:"|}{:AEIOU')
src = open(sys.argv[1], encoding='utf-8').read() if len(sys.argv) > 1 else sys.stdin.read()
sys.stdout.write(src.translate(T))
