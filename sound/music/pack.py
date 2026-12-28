import numpy as np,subprocess,base64,json
SR=44100
def enc(y,f,kb): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','2','-i','-','-b:a',f'{kb}k','-map_metadata','-1',f],input=y.T.astype('<f4').tobytes(),check=True); return open(f,'rb').read()
o={}; tot=0
for k,n,kb in (('menu','Menu',112),('office','Front_Office',96),('tape','Highlights',112),('day','Game_Day',112)):
    y=np.load(n+'.npy'); L=y.shape[1]/SR; p=int(.4*SR); z=np.concatenate([y[:,-p:],y,y[:,:p]],1) if k!='day' else np.pad(y,((0,0),(p,0))); b=enc(z,f'pk_{k}.mp3',kb); tot+=len(b); o[k]=[round(L,5),base64.b64encode(b).decode()]
s={}
for k,n in dict(td='Touchdown',fg='Field_Goal',first='First_Down',take='Takeaway',bad='Turnover',win='Win',loss='Loss',buy='Buy',unlock='Unlock').items():
    b=enc(np.load(n+'.npy'),f'pk_{k}.mp3',96); tot+=len(b); s[k]=base64.b64encode(b).decode()
y=np.load('Highlights.npy'); i=int(round(2*4*60/156*SR)); w=int(round(30*4*60/156*SR)); z=y[:,i:i+w]; subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','2','-i','-','-c:a','aac','-b:a','108k','-f','adts','pk_share.aac'],input=z.T.astype('<f4').tobytes(),check=True)
json.dump(dict(trk=o,stg=s,share=base64.b64encode(open('pk_share.aac','rb').read()).decode()),open('pack.json','w')); print('KB',tot//1024,{k:v[0] for k,v in o.items()})
