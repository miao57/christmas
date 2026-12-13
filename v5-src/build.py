import os,re,json
os.chdir(os.path.dirname(os.path.abspath(__file__)))
MODS={'three':'vendor/three.module.js','./three.core.js':'vendor/three.core.js','papercraft/lib/paperkit-2d.js':'lib/paperkit-2d.js','papercraft/lib/paperkit-3d.js':'lib/paperkit-3d.js',
'papercraft/lib/paper-life.js':'lib/paper-life.js','papercraft/lib/paper-sound.js':'lib/paper-sound.js','papercraft/lib/paper-motion.js':'lib/paper-motion.js',
'./paperkit-2d.js':'lib/paperkit-2d.js','./paper-motion.js':'lib/paper-motion.js','./harness5.js':'harness5.js','./scene5.js':'scene5.js'}
# canonical ids by file
ids={}; 
for k,v in MODS.items(): ids.setdefault(v,v)
def key(spec): return ids[MODS[spec]]
IMP=re.compile(r"^import\s+(.*?)\s+from\s+'([^']+)';?\s*$",re.M)
EXP_DECL=re.compile(r"^export\s+(async\s+function|function\*?|class|const|let|var)\s+([A-Za-z_$][\w$]*)",re.M)
EXP_LIST=re.compile(r"^export\s*\{([^}]*)\}\s*(?:from\s*'([^']+)')?;?\s*$",re.M)
def conv(path):
    s=open(path,encoding='utf-8').read()
    exports=[]   # (name, localExpr)
    pre=[]
    def imp(m):
        what,spec=m.group(1),m.group(2)
        k=json.dumps(key(spec))
        if what.startswith('* as '): return f"const {what[5:].strip()} = __r({k});"
        inner=what.strip()[1:-1]
        parts=[p.strip() for p in inner.split(',') if p.strip()]
        out=[]
        for p in parts:
            if ' as ' in p: a,b=[x.strip() for x in p.split(' as ')]; out.append(f"{a}: {b}")
            else: out.append(p)
        return f"const {{{', '.join(out)}}} = __r({k});"
    s=IMP.sub(imp,s)
    def expl(m):
        names=m.group(1); spec=m.group(2)
        parts=[p.strip() for p in names.split(',') if p.strip()]
        if spec:
            k=json.dumps(key(spec)); 
            for p in parts:
                if ' as ' in p: a,b=[x.strip() for x in p.split(' as ')]
                else: a=b=p
                exports.append((b,f"__r({k}).{a}"))
        else:
            for p in parts:
                if ' as ' in p: a,b=[x.strip() for x in p.split(' as ')]
                else: a=b=p
                exports.append((b,a))
        return ''
    s=EXP_LIST.sub(expl,s)
    def expd(m):
        exports.append((m.group(2),m.group(2))); return m.group(1)+' '+m.group(2)
    s=EXP_DECL.sub(expd,s)
    assert not re.search(r"^export\b",s,re.M),path
    assert not re.search(r"^import\b",s,re.M),path
    ex=''.join(f"Object.defineProperty(__x,{json.dumps(n)},{{enumerable:true,get:function(){{return {e};}}}});\n" for n,e in exports)
    return "'use strict';\n"+s+"\n"+ex
order=['vendor/three.core.js','vendor/three.module.js','lib/paperkit-2d.js','lib/paper-motion.js','lib/paperkit-3d.js','lib/paper-sound.js','lib/paper-life.js','harness5.js','scene5.js']
out=["(function(){function __yield(p){try{if(window.V5&&V5.prog)V5.prog(p/100);}catch(e){}return new Promise(function(r){var d=0;function f(){if(!d){d=1;r();}}requestAnimationFrame(function(){setTimeout(f,12);});setTimeout(f,250);});}var __defs={},__cache={};function __r(k){if(__cache[k])return __cache[k];var x={};__cache[k]=x;__defs[k](x,__r);return x;}"]
YM=[('const H = createHarness(',32),('// ---- sky (',40),('// ---- printed ground',48),('// ---- prints ---',56),('// ---- the world ---',68),('// ---- life:',78),('// ---- v5: the walker',86),('// ======================= v5: the journey',94)]
for p in order:
    body=conv(p).replace('</script','<\\/script')
    if p=='scene5.js':
        for m,pc in YM:
            assert body.count('\n'+m)==1,(m,body.count('\n'+m))
            body=body.replace('\n'+m,'\nawait __yield(%d);\n'%pc+m)
        out.append(f"__defs[{json.dumps(p)}]=function(__x,__r){{(async function(){{\n{body}\n}})().catch(function(e){{window.__v5err='boot: '+(e&&e.message||e)+' @'+String((e&&e.stack||'').split('\\n')[1]||'').trim().slice(-70);console.error(e);try{{if(window.V5&&V5.bootFail)V5.bootFail(window.__v5err);}}catch(e2){{}}}});}};")
    else:
        out.append(f"__defs[{json.dumps(p)}]=function(__x,__r){{\n{body}\n}};")
out.append("function run(){__r('scene5.js');}requestAnimationFrame(function(){setTimeout(run,40);});})();")
js='\n'.join(out)
open('bundle.js','w',encoding='utf-8').write(js)
print('bundle',len(js)//1024,'KB')
