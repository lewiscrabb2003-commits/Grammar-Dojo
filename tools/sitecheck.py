"""Run before publishing. Stops if anything unsafe, unfinished or untrue is left in the website files."""
import re,sys,hashlib,base64,os
bad=0
def fail(m):
    global bad;bad+=1;print('FAIL:',m)
PAGES=['index.html','teachers.html','privacy.html','terms.html','accessibility.html','credits.html','play/index.html','preview/index.html']
for p in PAGES:
    if not os.path.exists(p): fail(p+': missing'); continue
    s=open(p,encoding='utf-8').read()
    gaps=sorted(set(re.findall(r'GAP_[A-Z_]+',s)))
    if gaps: fail(p+': still has gaps to fill in ('+', '.join(gaps)+')')
    if re.search(r'fonts\.(googleapis|gstatic)',s): fail(p+': still loads Google Fonts')
    if 'CSP_PLACEHOLDER' in s: fail(p+': security policy not filled in')
    if re.search(r'login card|Classes &amp; pupil|data-a="plogin"|data-a="classes"|Set up classes|Got a login card',s,re.I): fail(p+': still offers pupil logins')
    m=re.search(r'http-equiv="Content-Security-Policy" content="([^"]*)"',s)
    if not m: fail(p+': no security policy'); continue
    for sc in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,re.S):
        h="'sha256-%s'"%base64.b64encode(hashlib.sha256(sc.encode('utf-8')).digest()).decode()
        if h not in m.group(1): fail(p+': a script changed but its security hash was not updated (run tools/sitecsp.py or tools/csp.py)')
    for e in re.findall(r'[\w.+-]+@[\w-]+\.[\w.]+',s):
        if e.endswith('.sch.uk'): continue
        i=s.find(e)
        if '<!--email_off-->' not in s[max(0,i-20):i]: fail(p+': email address '+e+' is not wrapped in email_off (Cloudflare would scramble it)')
    if p.startswith('preview/') and 'noindex' not in s: fail(p+': preview must have noindex')
sw=open('sw.js').read()
if 'PENDING' in sw: fail('sw.js: set VERSION to a real version before publishing')
if 'googleapis' in sw: fail('sw.js: still refers to Google Fonts')
for f in ['fonts/baloo2.woff','fonts/lexend.woff','fonts/OFL-Baloo2.txt','fonts/OFL-Lexend.txt']:
    if not os.path.exists(f): fail(f+' missing')
print('SITE CHECK PASSED' if not bad else '%d problem(s)'%bad); sys.exit(1 if bad else 0)
