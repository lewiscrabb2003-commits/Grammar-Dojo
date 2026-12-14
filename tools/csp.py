"""Fill in the Content-Security-Policy for a built page: allow only this site, Supabase, and the page's own inline scripts (by hash)."""
import sys,re,hashlib,base64
SUPA='https://qlidhyspdxzgyuvyteif.supabase.co'
for p in sys.argv[1:]:
    s=open(p,encoding='utf-8').read()
    hs=["'sha256-%s'"%base64.b64encode(hashlib.sha256(m.encode('utf-8')).digest()).decode() for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,re.S)]
    pol=("default-src 'self'; script-src 'self' %s; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; "
         "connect-src 'self' %s; media-src 'self' data: blob:; worker-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'self'; object-src 'none'; upgrade-insecure-requests")%(' '.join(hs),SUPA)
    if 'CSP_PLACEHOLDER' not in s: sys.exit(p+': no CSP_PLACEHOLDER')
    s=s.replace('CSP_PLACEHOLDER',pol)
    open(p,'w',encoding='utf-8').write(s);print(p,'scripts hashed:',len(hs))
