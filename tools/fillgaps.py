"""Fill in the owner's details on every page. Usage:
   python3 tools/fillgaps.py --who "Name or school" --email "address" --basis "legitimate interests …" """
import argparse,glob,html
a=argparse.ArgumentParser();a.add_argument('--who',required=True);a.add_argument('--email',required=True);a.add_argument('--basis',required=True);o=a.parse_args()
for p in glob.glob('*.html'):
    s=open(p,encoding='utf-8').read();n=s
    n=n.replace('GAP_WHO_RUNS_IT',html.escape(o.who)).replace('GAP_CONTACT_EMAIL',html.escape(o.email)).replace('GAP_LAWFUL_BASIS',html.escape(o.basis))
    if n!=s: open(p,'w',encoding='utf-8').write(n);print('filled',p)
