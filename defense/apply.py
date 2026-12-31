# the defender's close-up. Puts def.js into ../index.html after crowd/ and points the close-up sheet at the one with the new poses. Run after closeups/apply.py and stops/apply.py. Safe to run again.
# New drawings: poses.py (reads recipe.json, writes poses.json and an asset). The camera changes it needs are in soul/tv.js, the hooks in stops/stops.js.
import os,json
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read(); F=json.load(open(D+'poses.json'))
i=s.index("const SO_SRC='")+len("const SO_SRC='"); j=s.index("'",i); s=s[:i]+F['src']+s[j:]
a,b='/*defense*/\n','/*/defense*/\n'; js=a+open(D+'def.js',encoding='utf8').read().replace('/*POSES*/',json.dumps(F['meta'],separators=(',',':'))).replace('/*FIX*/','{rp:[67,75],ra:[66,75],rpH:[62,76],raH:[65,76]}')+b
if a in s: i=s.index(a); j=s.index(b)+len(b); s=s[:i]+js+s[j:]
else: m='/*/crowd*/\n'; assert s.count(m)==1; i=s.index(m)+len(m); s=s[:i]+js+s[i:]
open(I,'w',encoding='utf8').write(s); print('defense',len(js))
