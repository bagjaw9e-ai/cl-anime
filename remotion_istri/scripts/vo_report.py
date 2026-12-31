import json,subprocess
D=json.load(open('public/vo/raw.json')); tot=0
for k,r in D.items():
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'public/vo/{k}.flac'],capture_output=True,text=True).stdout); tot+=d
    n=len(r['say'].split()); print(k,r['who'],round(d,2),'kata',n,'/',len(r['wb']),'' if n==len(r['wb']) else 'BEDA '+' '.join(w[0] for w in r['wb']))
print(len(D),'baris', round(tot,1),'dtk')
