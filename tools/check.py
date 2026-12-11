"""Pre-publish checks for Grammar Dojo. Run before every push:
    python3 tools/check.py [path/to/play/index.html]
Needs Python Playwright and Chrome. Exits with code 1 if anything fails."""
import asyncio, sys, os, tempfile
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'play', 'index.html')
HOOK = "if(S.toShop&&P()){S.toShop=false;act('shop','')}\n"
CHROME = next((c for c in ['/usr/bin/google-chrome', '/usr/bin/chromium'] if os.path.exists(c)), None)

CHECK_JS = r'''()=>{const {GEN,TM,Y,TIP,IT,ITM,AN,hero,HAT,EYE,NECK,HELD,PET,BG}=window.__T;const bad=[];
 const val=(id,l,q)=>{const J=JSON.stringify(q);if(!Array.isArray(q))return bad.push(id+l+' notarray');
  if(/undefined|null|NaN/.test(J))bad.push(id+l+' undefined: '+J);const t=q[0];
  if(t==='m'){if(new Set(q[2]).size!==q[2].length)bad.push(id+l+' duplicate options: '+J);if(!(q[3]>=0&&q[3]<q[2].length))bad.push(id+l+' answer index: '+J)}
  else if(t==='t'){const w=q[2].split(' ');if(!q[3].length||!q[3].every(i=>i>=0&&i<w.length))bad.push(id+l+' tap index: '+J)}
  else if(t==='g'){const w=q[2].split(' ');if(!(q[3]>=0&&q[3]<w.length))bad.push(id+l+' gap index: '+J)}
  else if(t==='s'){if(!q[3].length||q[3].some(([w,c])=>!(c>=0&&c<q[2].length)))bad.push(id+l+' sort: '+J)}
  else if(t==='y'){if(q[2]==null||q[2]==='')bad.push(id+l+' typed answer: '+J)}
  else if(t==='k'){if(q[2].length!==q[3].length+1||!q[3].every(a=>q[4].includes(a))||/[.,?!]$/.test(q[2][q[2].length-2]||'')&&q[3][q[3].length-1])bad.push(id+l+' fill-gap: '+J)}
  else if(t!=='w')bad.push(id+l+' unknown type: '+J)};
 let n=0;Y.forEach(y=>y.t.forEach(t=>{if(!TIP[t.id])bad.push(t.id+' has no tip');
  for(let l=0;l<3;l++){(t.q[l]||[]).forEach(q=>{val(t.id,l,q);n++});
   if(GEN[t.id])for(let i=0;i<150;i++){let q;try{q=GEN[t.id][l]()}catch(e){bad.push(t.id+l+' generator threw '+e.message);break}val(t.id,l,q);n++}
   if(!(t.q[l]||[]).length&&!GEN[t.id])bad.push(t.id+l+' has no questions')}}));
 const chars=Object.keys(AN),slots={hat:HAT,eyes:EYE,neck:NECK,held:HELD,pet:PET,bg:BG};let r=0;
 IT.forEach(it=>{if(slots[it.sl]&&!slots[it.sl][it.id])bad.push('item '+it.id+' has no drawing');
  chars.forEach(c=>{try{const s=hero(c,{belt:'b_white',gi:'gi_white',[it.sl]:it.id});if(s.includes('undefined'))bad.push('drawing '+c+'+'+it.id+' has undefined');r++}catch(e){bad.push('drawing '+c+'+'+it.id+' threw '+e.message)}})});
 return {bad:[...new Set(bad)],n,r}}'''

async def main():
    src = open(SRC, encoding='utf-8').read()
    if HOOK not in src:
        print('FAIL: test hook line not found'); sys.exit(1)
    src = src.replace(HOOK, HOOK + "window.__T={GEN,TM,Y,TIP,IT,ITM,AN,hero,HAT,EYE,NECK,HELD,PET,BG,S,P,cq};window.__BG={BG,BGFX};window.__L={noun:[...W2N,...W2O,...W2TH,...Y1N,...Y1AN,...Y1T,...Y3NN,...Y3TH,...NO,...W2PR,...COMN,...ANIM,...THG,...CONC,...ABS],verb:[...W2V3,...W2VP,...W2TV,...W2VB,...Y1V,...Y1VB,...VB],adjective:[...W2AJ,...Y1A,...Y3AJ,...Y3TA,...AJ],adverb:[...AVL,...ATP,...APLACE,...AMAN,...FREQ,...WHEN],preposition:[...PL,...TP,...Y3PL]};\n", 1)
    tmp = os.path.join(tempfile.mkdtemp(), 'check.html'); open(tmp, 'w', encoding='utf-8').write(src)
    fails = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=['--no-sandbox']) if CHROME else await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1200, 'height': 860}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + tmp); await pg.wait_for_timeout(500)
        res = await pg.evaluate(CHECK_JS)
        fails += res['bad']
        cbad = await pg.evaluate(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'content_check.js'), encoding='utf-8').read())
        print(f'content checks: {len(cbad)} problem(s)')
        fails += cbad
        print(f"checked {res['n']} questions and {res['r']} character/item drawings")
        # smoke test: new player, play a round answering by keyboard/clicks, reach results
        await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('[data-a=newp]'); await pg.fill('#pname', 'Test'); await pg.click('form[data-f=mkp] button.red'); await pg.wait_for_timeout(600)
        for tid in ['y1a', 'y3d', 'y6a']:
            await pg.evaluate(f"startRound('{tid}',0)"); await pg.wait_for_timeout(500)
            for _ in range(5):
                await pg.evaluate("answer(Math.random()<.6,'x')"); await pg.wait_for_timeout(100)
                await pg.evaluate("nextQ()"); await pg.wait_for_timeout(150)
            scr = await pg.evaluate("window.__T.S.scr")
            if scr != 'result': fails.append(f'round {tid} did not reach results (screen: {scr})')
        for scr in ['home', 'shop', 'ward', 'profiles']:
            await pg.evaluate(f"go('{scr}')"); await pg.wait_for_timeout(300)
        fails += ['page error: ' + e for e in errs]
        await b.close()
    if fails:
        print(f'FAIL ({len(fails)}):'); [print(' -', f) for f in fails[:200]]; sys.exit(1)
    print('ALL CHECKS PASSED')
asyncio.run(main())
