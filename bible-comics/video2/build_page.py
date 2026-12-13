"""Assemble the player page. Usage: python3 build_page.py <audio_dir_with_timeline> <out_dir>"""
import sys,json,os,re,subprocess
A,O=sys.argv[1],sys.argv[2]; os.makedirs(O,exist_ok=True)
h=os.path.dirname(os.path.abspath(__file__))
t=open(h+'/player.tpl.html').read()
j=open(h+'/../art/jesus.svg').read()
j=j[j.index('>',j.index('<svg'))+1:j.rindex('</svg>')]
for idn in ['sky','sun','skin','hair','robe','red','hand','eyeL','eyeR']:
    j=j.replace('id="%s"'%idn,'id="J%s"'%idn).replace('url(#%s)'%idn,'url(#J%s)'%idn)
tl=json.load(open(A+'/timeline.json'))
t=t.replace('%%ART%%',open(h+'/../art/art2.js').read()).replace('%%JESUS%%',json.dumps(j,ensure_ascii=False)).replace('%%TL%%',json.dumps(tl,ensure_ascii=False)).replace('%%SCENES%%',open(h+'/scenes.js').read())
open(O+'/index.html','w').write(t)
subprocess.run(['ffmpeg','-v','error','-y','-i',A+'/audio.wav','-codec:a','libmp3lame','-b:a','128k',O+'/audio.mp3'],check=True)
print('ok',os.path.getsize(O+'/index.html'),os.path.getsize(O+'/audio.mp3'))
