# Adds the theme music. Works with or without the Club tab in place.
# usage: python3 music/apply.py <index.html without the music> <output.html>
import os,sys,base64
src,dst=sys.argv[1:3]; d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'')
s=open(src).read(); assert 'THEME MUSIC: the Dudefest groove' not in s,'already applied'
a="""'+(SND.on?'on':'off')+'</button><button class="jb inR dark glass" data-a="howto\""""
assert s.count(a)==1,'home screen Sound button changed'
s=s.replace(a,"""'+(SND.on?'on':'off')+'</button><button class="jb inR dark glass" data-a="music" style="animation-delay:.29s;flex:1;min-height:44px;font-size:14px;font-weight:700">Music '+(musOn()?'on':'off')+'</button><button class="jb inR dark glass" data-a="howto\"""")
e='</script>\n<button id="krBtn"'; assert s.count(e)==1,'end of the main script changed'
b=base64.b64encode(open(d+'dudefest-theme.mp3','rb').read()).decode()
s=s.replace(e,"const THEME_SRC='data:audio/mpeg;base64,"+b+"';\n"+open(d+'music.js').read()+'\n'+e)
open(dst,'w').write(s); print('ok',len(s))
