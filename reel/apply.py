# puts the tape and the edit into the game: python3 reel/apply.py index.html   (run once on a file that doesn't have it)
import sys,base64,os
D=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p,encoding='utf8').read(); assert 'const RP={cur' not in s,'already in'
R=lambda f: open(os.path.join(D,f),encoding='utf8').read()
a="  @media (prefers-reduced-motion:reduce){ #pw *"; assert s.count(a)==1; s=s.replace(a,R('edit.css')+a)
tune='const ED_TUNE={'+','.join(k+":'"+base64.b64encode(open(os.path.join(D,k+'.mp3'),'rb').read()).decode()+"'" for k in ('hype','clutch','loss'))+'};\n'
e=s.index("<script>if('serviceWorker' in navigator"); j=s.rindex('</script>',0,e); s=s[:j]+'\n'+R('rec.js')+R('edit.js')+R('story.js')+tune+R('play.js')+s[j:]
open(p,'w',encoding='utf8').write(s); print(round(len(s)/1e6,2),'MB')
