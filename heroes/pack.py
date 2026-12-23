import base64
m=open('heroes.json').read(); b=base64.b64encode(open('heroes.png','rb').read()).decode()
import sys; open(sys.argv[1],'w').write(open('heroes.js').read().replace('/*META*/',m).replace('/*SRC*/','data:image/png;base64,'+b))
