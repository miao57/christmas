# Build the upload folder (上线包) from the release page. The site address lives in site.txt only.
#   python3 -I pack.py            -> uses site.txt
import json,os,re
root=os.path.dirname(os.path.abspath(__file__))+'/..'
SITE=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'site.txt'),encoding='utf-8').read().strip().rstrip('/')
assert re.match(r'^https://[a-z0-9.-]+$',SITE),SITE
heads=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'heads.json'),encoding='utf-8'))
s=open(root+'/赛博浪漫-圣诞通用版-v5.min.html',encoding='utf-8').read()
M='<link rel="icon" href="data:," />'; assert s.count(M)==1
for pg,h in heads.items():
    f=root+'/deploy/'+pg; os.makedirs(os.path.dirname(f),exist_ok=True)
    open(f,'w',encoding='utf-8').write(s.replace(M,'@@H@@',1).replace('@@H@@',h.replace('{{SITE}}',SITE)))
open(root+'/deploy/_redirects','w').write('/ja/c/*  /ja/index.html  200\n/zh/c/*  /zh/index.html  200\n/en/c/*  /en/index.html  200\n')
print('packed for',SITE)
