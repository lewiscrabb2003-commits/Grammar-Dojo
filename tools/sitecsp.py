"""Adds (or refreshes) the Content-Security-Policy on the website's information pages. Run after any change to a page's inline scripts."""
import re,hashlib,base64,sys
PAGES=['index.html','teachers.html','privacy.html','terms.html','accessibility.html','credits.html']
for p in PAGES:
    s=open(p,encoding='utf-8').read()
    s=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?','',s)
    hs=["'sha256-%s'"%base64.b64encode(hashlib.sha256(m.encode('utf-8')).digest()).decode() for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,re.S)]
    pol=("default-src 'self'; script-src 'self' %s; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; "
         "worker-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; upgrade-insecure-requests")%' '.join(hs)
    s=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="%s">'%pol,1)
    open(p,'w',encoding='utf-8').write(s);print(p,'scripts hashed:',len(hs))
