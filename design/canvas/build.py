"""Draws the static design screens into project/. Run: python3 build.py"""
import json,re,os
LIGHT=dict(page='#ffffff',table='#eaeefa',raised='#ffffff',ink='#141c42',quiet='#525b80',line='#c3cae0',you='#2a4bdc',onyou='#ffffff',ai='#ff9348',onai='#141c42',soft='#ffe1cb',gone='#d3d8e6',ongone='#525b80',hero='#2a4bdc',good='#141c42',code='#f4f6fd')
DARK=dict(page='#121730',table='#1b2244',raised='#283158',ink='#f0f2fb',quiet='#b0b8d8',line='#48527f',you='#8ea4ff',onyou='#10173a',ai='#ff9d59',onai='#141c42',soft='#5a3a2e',gone='#3a4368',ongone='#b0b8d8',hero='#2339ad',good='#f0f2fb',code='#0d1126')
H=json.load(open('heights.json')) if os.path.exists('heights.json') else {}
C=LIGHT
def d(style,*k,tag='div',attr=''): return f'<{tag} {attr+" " if attr else ""}style="{style}">{"".join(k)}</{tag}>'
def col(gap,*k,x='',tag='div'): return d(f'display: flex; flex-direction: column; gap: {gap}px; {x}',*k,tag=tag)
def row(gap,*k,x='',tag='div'): return d(f'display: flex; gap: {gap}px; align-items: center; {x}',*k,tag=tag)
def t(size,w,text,color='ink',x='',tag='p'):
    lh=1.08 if size>=32 else 1.25 if size>=22 else 1.5
    ls='-0.025em' if size>=32 else '-0.01em' if w>=800 else '0'
    return d(f'margin: 0; font-size: {size}px; font-weight: {w}; line-height: {lh}; letter-spacing: {ls}; color: {C.get(color,color)}; {x}',text,tag=tag)
def tok(w,size,kind='you',x=''):
    r=max(4,round(size*.18))
    if kind=='slot': return d(f'width: {round(size*2.2)}px; box-sizing: border-box; border: 2px dashed {C["quiet"]}; border-radius: {r}px; min-height: {round(size*1.5)}px; {x}',tag='span',attr='aria-label="Next token" role="img"')
    if kind=='open': return d(f'padding: {size*.22:.0f}px {size*.4:.0f}px {size*.26:.0f}px; border-radius: {r}px; background: transparent; box-shadow: inset 0 0 0 2px {C["you"]}; color: {C["ink"]}; font-size: {size}px; font-weight: 600; line-height: 1; {x}',w,tag='span')
    bg,fg={'you':('you','onyou'),'ai':('ai','onai'),'gone':('gone','ongone'),'raw':('raised','ink')}[kind]
    return d(f'padding: {size*.22:.0f}px {size*.4:.0f}px {size*.26:.0f}px; border-radius: {r}px; background: {C[bg]}; color: {C[fg]}; font-size: {size}px; font-weight: 600; line-height: 1; {x}',w,tag='span')
def toks(size,items,gap=4): return d(f'display: flex; flex-wrap: wrap; gap: {gap}px',*[tok(w,size,k) for w,k in items])
Y=lambda s:[(w,'you') for w in s.split()]
def btn(text,kind='main',full=False,x=''):
    s={'main':f'background: {C["ink"]}; color: {C["page"]}','white':'background: #ffffff; color: #141c42','line':f'background: transparent; color: {C["ink"]}; box-shadow: inset 0 0 0 2px {C["line"]}'}[kind]
    return d(f'border: 0; font: inherit; font-size: 18px; font-weight: 600; {s}; border-radius: 12px; min-height: 52px; padding: 10px 26px; {"width: 100%;" if full else ""} {x}',text,tag='button',attr='type="button"')
def icon(path,label): return d(f'border: 0; background: transparent; color: {C["ink"]}; width: 44px; height: 44px; padding: 10px; flex: none',f'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="{path}"></path></svg>',tag='button',attr=f'type="button" aria-label="{label}"')
CLOSE='M5 5l14 14M19 5L5 19'; LIST='M4 6h16M4 12h16M4 18h10'
def logo(c=None): 
    a,b,e=c or (C['you'],C['ai'],C['quiet'])
    return row(3,*[d(f'width: {w}px; height: 18px; border-radius: 4px; box-sizing: border-box; {s}') for w,s in((24,f'background: {a}'),(14,f'background: {b}'),(18,f'border: 2px dashed {e}'))])
def bar(i,n,h=8,part=1):
    if part<1: return d('display: flex; gap: 4px; flex: 1 1 0',*[d(f'flex: 1 1 0; height: {h}px; border-radius: 3px; overflow: hidden; background: {C["you"] if k<i-1 else C["line"]}',d(f'width: {part*100:.0f}%; height: {h}px; background: {C["you"]}') if k==i-1 else '') for k in range(n)],attr=f'role="img" aria-label="Topic {i} of {n}"')
    return d('display: flex; gap: 4px; flex: 1 1 0',*[d(f'flex: 1 1 0; height: {h}px; border-radius: 3px; background: {C["you"] if k<i else C["line"]}') for k in range(n)],attr=f'role="img" aria-label="Topic {i} of {n}"')
def note(s): return t(16,400,s,'quiet')
def term(w): return f'<span style="text-decoration: underline; text-decoration-style: dotted; text-decoration-thickness: 2px; text-underline-offset: 4px">{w}</span>'

P1=[('Foundations','Basic programming',['AI, machine learning, deep learning and LLMs','Neural networks','How a neural network learns','Language models: predicting the next token'],Y('The build')+[('failed','ai')]),
('Inside the transformer','Module 1',['Tokenization','Embeddings','Attention: the idea','Attention: query, key and value','The full transformer'],Y('token iz ation')),
('How LLMs are trained','Modules 1 and 2',['Pretraining','From text predictor to assistant','Fine-tuning, LoRA and distillation'],[('base model','open'),('assistant','ai')]),
('How LLMs run','Modules 2 and 3',['Inference, KV cache and speed','Sampling: temperature, top-k, top-p','Context window and its problems','Reasoning models'],[('old','gone'),('old','gone')]+Y('new new')+[('','slot')]),
('Limits and model choice','Modules 3 and 4',['Hallucination','Knowledge cutoff and memory','Benchmarks and choosing a model'],[('Sounds right','ai'),('True?','open')])]
P2=[('APIs and prompting','Requests, prompts, streaming, structured output, cost'),('Evaluation','Test sets, graders, regression tests'),('RAG','Search by meaning, chunking, answers with citations'),('Tools and agents','Tool calling, workflows, the agent loop, MCP'),('Security','Prompt injection, permissions, data leaks'),('Production','Architecture, AI user experience, monitoring, final project')]
def bars(items,other=None,size=17,guess=None,h=42):
    out=[]
    for i,(w,n) in enumerate(items):
        out.append(d(f'position: relative; background: {C["raised"]}; border-radius: 8px; height: {h}px; overflow: hidden',d(f'position: absolute; left: 0; top: 0; bottom: 0; width: {n*.8:.1f}%; border-radius: 8px; background: {C["ai" if i==0 else "soft"]}'),d(f'position: absolute; left: 0; top: 0; right: 0; bottom: 0; display: flex; align-items: center; justify-content: space-between; padding: 0 14px; font-size: {size}px; font-weight: 600; color: {C["ink"]}',d(f'color: {C["onai"] if i==0 and n>25 else C["ink"]}',w+(', your guess' if w==guess else ''),tag='span'),f'<span>{n}%</span>')))
    if other: out.append(row(0,t(16,400,'All other tokens together','quiet'),t(16,600,f'{other}%','quiet'),x='justify-content: space-between; padding: 4px 14px'))
    return col(5,*out)
NEXT=[('tests',46),('config',23),('server',15),('network',7)]
T4=['How can a program write a new sentence?','What a language model does','Start by counting: n-grams','Try it: predict the next token','Writing a sentence, one token at a time','From n-grams to LLMs','In code: build a small one','Check yourself','Explain it in one minute']
TICK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"></path></svg>'
def topics(p,small=False):
    out=[]
    for i,x in enumerate(T4):
        done=i<3; now=i==3
        mark=d(f'width: 28px; height: 28px; border-radius: 6px; flex: none; box-sizing: border-box; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 600; '+(f'background: {C["you"]}; color: {C["onyou"]}' if done else f'background: {C["ai"]}; color: {C["onai"]}' if now else f'border: 2px solid {C["line"]}; color: {C["quiet"]}'),TICK if done else str(i+1))
        out.append(d(f'display: flex; align-items: center; gap: 14px; min-height: {48 if small else 58}px; padding: 4px 12px; border-radius: 10px; text-decoration: none; color: {C["ink"]}; box-sizing: border-box; '+(f'background: {C["table"]}' if now else ''),mark,d(f'font-size: {17 if small else 18}px; font-weight: {600 if now else 400}; line-height: 1.35; flex: 1 1 0',x),t(16,600,'You are here',x='flex: none') if now and not (p and small) else '',tag='a',attr=f'href="#topic-{i+1}"'+(' aria-current="step"' if now else '')))
    return col(2,*out)
def home(p):
    g=20 if p else 83; W=lambda s:f'color: #ffffff; {s}'
    pic=d(f'background: {C["page"]}; border-radius: 20px; padding: {20 if p else 28}px; {"" if p else "width: 520px; flex: none; box-sizing: border-box"}',col(18,toks(20 if p else 23,Y('The build failed because the')+[('','slot')]),col(8,t(16,600,'What comes next?'),d(f'background: {C["table"]}; border-radius: 12px; padding: 8px',bars(NEXT,9,h=38))),note('Simplified example')))
    head=col(22,t(44 if p else 72,800,'Understand how LLMs really work','#ffffff',tag='h1',x='text-wrap: balance'),t(20 if p else 22,400,'Clear, interactive lessons for developers. Open the model, change things, and see why it answers the way it does.','#ffffff',x='max-width: 560px; line-height: 1.45'),d('display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: center',btn('Start Module 1','white'),t(16,400,'Free, with no login','#ffffff')),x='flex: 1 1 0')
    nav=row(0,logo(('#ffffff','#ff9348','#ffffff')),d('color: #ffffff; font-size: 17px; font-weight: 600; min-height: 44px; display: inline-flex; align-items: center','Learning path',tag='a',attr='href="#path"'),x=f'justify-content: space-between; padding: 8px {g}px')
    hero=d(f'background: {C["hero"]}',nav,(col if p else row)(36 if p else 72,head,pic,x=f'padding: {28 if p else 56}px {g}px {40 if p else 80}px'))
    cont=d(f'padding: {28 if p else 40}px {g}px 0',(col if p else row)(16 if p else 32,col(4,note('Continue where you stopped'),t(22,800,'Language models: predicting the next token',tag='h2')),d('' if p else 'width: 260px; flex: none',col(8,row(0,bar(4,9)),note('Topic 4 of 9: try it'))),btn('Continue',full=p),x=f'background: {C["table"]}; border-radius: 16px; padding: {20 if p else 28}px; {"" if p else "justify-content: space-between"}'))
    mods=[]; n=0
    for i,(a,need,ls,v) in enumerate(P1):
        rows=[]
        for l in ls:
            n+=1; ready=i==0
            cnt={1:8,2:10,3:10,4:9}.get(n); op=n==4
            rows.append(row(14,t(17,600,str(n),'quiet',x='width: 24px; flex: none'),d(f'color: {C["ink"] if ready else C["quiet"]}; font-size: 18px; font-weight: {600 if ready else 400}; line-height: 1.35; flex: 1 1 0',l,tag='a' if ready else 'span',attr='href="#lesson"' if ready else ''),t(16,600 if op else 400,f'{cnt} topics' if ready else 'Planned','ink' if ready else 'quiet',x='flex: none'),d(f'width: 24px; height: 44px; flex: none; display: flex; align-items: center; justify-content: center; border: 0; padding: 0; background: transparent; color: {C["ink"]}',f'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{"M5 15l7-7 7 7" if op else "M5 9l7 7 7-7"}"></path></svg>',tag='button',attr=f'type="button" aria-label="{"Hide" if op else "Show"} topics in lesson {n}"') if ready else '',x=f'min-height: 60px; padding: 8px 0; box-sizing: border-box; {"" if op else "border-bottom: 1px solid "+C["line"]}'))
            if op: rows.append(d(f'padding: 0 0 18px {0 if p else 38}px; border-bottom: 1px solid {C["line"]}',topics(p,True)))
        left=col(12,t(26 if p else 32,800,f'{i+1}. {a}',tag='h3'),note(f'Needed first: {need.lower() if i==0 else need}'),toks(17,v,3),x='' if p else 'width: 400px; flex: none')
        mods.append((col if p else row)(12 if p else 72,left,col(0,*rows,x='flex: 1 1 0'),x=f'border-top: 3px solid {C["ink"]}; padding: 28px 0 {36 if p else 48}px; {"" if p else "align-items: flex-start"}'))
    path=col(28 if p else 40,col(10,t(36 if p else 52,800,'Part 1. Understand LLMs',tag='h2'),t(18,400,'19 lessons, in order. Each one uses only what came before it.')),col(0,*mods),x=f'padding: {56 if p else 80}px {g}px 24px')
    part2=col(28,col(10,t(36 if p else 52,800,'Part 2. Build with LLMs',tag='h2'),t(18,400,'23 planned lessons. One task board app grows through every module.')),d(f'display: grid; grid-template-columns: repeat({1 if p else 3}, minmax(0, 1fr)); gap: {24 if p else 40}px',*[col(6,t(24,800,f'{i+6}. {a}',tag='h3'),t(17,400,b,'quiet'),x=f'border-top: 3px solid {C["ink"]}; padding-top: 16px') for i,(a,b) in enumerate(P2)]),x=f'background: {C["table"]}; padding: {56 if p else 72}px {g}px')
    return hero+cont+path+part2
TOT=8
def lap(where,step,tot,left,right,main='Continue',part=1,over=''):
    return d('position: relative; height: 768px; display: flex; flex-direction: column; overflow: hidden',
     row(0,row(18,logo(),t(17,600,where)),row(4,row(8,icon(LIST,'Show all topics'),t(16,400,'All topics','quiet')),icon(CLOSE,'Close lesson')),x='height: 64px; flex: none; padding: 0 24px 0 32px; justify-content: space-between'),
     d('flex: 1 1 0; display: flex; min-height: 0',col(18,*left,x='width: 520px; flex: none; box-sizing: border-box; padding: 36px 48px 24px 83px; justify-content: center'),d(f'flex: 1 1 0; min-width: 0; box-sizing: border-box; background: {C["table"]}; border-radius: 28px 0 0 28px; padding: 32px 56px; display: flex; flex-direction: column; justify-content: center; gap: 22px',*right)),
     row(28,btn('Back','line'),row(14,t(16,400,f'Topic {step} of {tot}','quiet',x='flex: none'),bar(step,tot,part=part),x='flex: 1 1 0'),btn(main),x='height: 88px; flex: none; padding: 0 32px 0 83px'),over)
def ph(step,tot,body,main='Continue',over='',back=True,part=1):
    return d('position: relative; height: 844px; display: flex; flex-direction: column; overflow: hidden',
     row(8,icon(CLOSE,'Close lesson'),bar(step,tot,part=part),icon(LIST,'Show all topics'),x='height: 60px; flex: none; padding: 0 8px'),
     col(16,*body,x='flex: 1 1 0; min-height: 0; padding: 12px 20px 0'),
     row(10,btn('Back','line',x='flex: none; padding: 10px 20px') if back else '',btn(main,x='flex: 1 1 0'),x='flex: none; padding: 12px 20px 24px'),over)
def panel(*k,x=''): return col(16,*k,x=f'background: {C["table"]}; border-radius: 18px; padding: 20px; {x}')
def count(sz=17):
    rows=[('failed',3,50),('passed',2,33),('finished',1,17)]
    return col(8,*[row(14,d('width: 92px; flex: none; display: flex',tok(w,sz,'ai')),row(4,*[d(f'width: 24px; height: 24px; border-radius: 5px; background: {C["ai"]}') for _ in range(n)],x='flex: 1 1 0'),t(17,600,f'{n} of 6'),t(17,600,f'{pc}%','ink',x='width: 48px; text-align: right')) for w,n,pc in rows])
def idea_l(): return [t(40,800,'Start by counting',tag='h1'),t(18,400,'The simplest language model only counts. It reads some text and records which word follows each word.'),t(18,400,'Here, “build” appears six times. Three times, the next word is “failed”. So after “build”, the chance of “failed” is 3 ÷ 6, or 50%.'),t(18,400,f'A model that predicts from the last few words is called an {term("n-gram model")}.')]
LOG=['failed','passed','failed','finished','failed','passed']
def logs(two=True):
    return d(f'display: grid; grid-template-columns: repeat({2 if two else 1}, minmax(0, 1fr)); gap: 8px 20px',*[toks(17,[('the','raw'),('build','you'),(w,'ai')],3) for w in LOG])
def opts(two=True): return d('display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px',*[d(f'border: 0; font: inherit; font-size: 19px; font-weight: 600; text-align: left; background: {C["raised"]}; color: {C["ink"]}; border-radius: 10px; min-height: 54px; padding: 8px 16px',w,tag='button',attr='type="button"') for w in('server','network','tests','config')])
S5=Y('The build failed because the')
def codebox(size=16):
    K=lambda s:f'<span style="color: {C["you"]}; font-weight: 600">{s}</span>'
    lines=[f'{K("function")} train(text: string) {{',f'  {K("const")} counts: Record&lt;string, Record&lt;string, number&gt;&gt; = {{}};',f'  {K("const")} words = text.split(" ");',f'  {K("for")} ({K("let")} i = 0; i &lt; words.length - 1; i++) {{',f'    {K("const")} next = (counts[words[i]] ??= {{}});','    next[words[i + 1]] = (next[words[i + 1]] ?? 0) + 1;','  }',f'  {K("return")} counts;','}','','train(logs)["build"];']
    return d(f'margin: 0; background: {C["code"]}; color: {C["ink"]}; border-radius: 14px; padding: 22px 24px; font: 400 {size}px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre; overflow-x: auto','\n'.join(lines),tag='pre')
def tabs(a,b,first=0): return d(f'display: inline-flex; gap: 4px; background: {C["raised"]}; border-radius: 12px; padding: 4px; align-self: flex-start',*[d(f'border: 0; font: inherit; font-size: 17px; font-weight: 600; min-height: 44px; padding: 6px 18px; border-radius: 9px; background: {C["ink"] if i==first else "transparent"}; color: {C["page"] if i==first else C["ink"]}',w,tag='button',attr=f'type="button" aria-pressed="{"true" if i==first else "false"}"') for i,w in enumerate((a,b))])
def attn(p=False):
    words=['The','server','rejected','the','request','because','it','was']; wt=[2,52,9,2,14,3,15,3]
    if p: return col(6,*[row(10,d('width: 96px; flex: none; display: flex; justify-content: flex-end',tok(w,17,'you' if n>10 else 'raw')),d('flex: 1 1 0',d(f'width: {max(2,n*1.7)}%; height: 18px; border-radius: 4px; background: {C["you"] if n>10 else C["line"]}')),t(16,600 if n>10 else 400,f'{n}%','ink' if n>10 else 'quiet',x='width: 40px; text-align: right')) for w,n in zip(words,wt)])
    ws=[len(w)*9.6+16 for w in words]; last=10*9.6+16; xs=[];x=0
    for w in ws: xs.append(x+w/2); x+=w+5
    tx=x+last/2; tot=x+last; h=190; arcs=''
    for c,n in sorted(zip(xs,wt),key=lambda q:q[1]):
        r=(tx-c); arcs+=f'<path d="M{tx:.0f} {h} C{tx:.0f} {h-min(230,r*.62+24):.0f} {c:.0f} {h-min(230,r*.62+24):.0f} {c:.0f} {h}" fill="none" stroke="{C["you"] if n>10 else C["line"]}" stroke-width="{max(1.5,n/4.2):.1f}"></path>'
    T=lambda w,wd,k,n:col(8,d(f'width: {wd:.0f}px; box-sizing: border-box; height: 36px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 17px; font-weight: 600; background: {C[k]}; color: {C["onyou" if k=="you" else "onai" if k=="ai" else "ink"]}',w),t(16,600 if n and n>10 else 400,f'{n}%' if n else '','ink' if n and n>10 else 'quiet',x='text-align: center'))
    return d(f'width: {tot:.0f}px; max-width: 100%',f'<svg width="{tot:.0f}" height="{h}" viewBox="0 0 {tot:.0f} {h}" role="img" aria-label="Lines from overloaded to earlier words. The thickest goes to server, 52 percent" style="display: block">{arcs}</svg>',d('display: flex; gap: 5px',*[T(w,wd,'you' if n>10 else 'raised',n) for w,wd,n in zip(words,ws,wt)],T('overloaded',last,'ai',0)))
Q=['It searches its training text for the same sentence','It gives every token a chance, from the text so far','It checks which next word makes the sentence true']
def quiz(p):
    W='<strong>Right.</strong> The chances come from patterns learned in training, applied to the text so far.'
    return [col(8,*[col(4,t(18,600 if i==1 else 400,q),t(17,400,W) if i==1 else '',x=f'border: 2px solid {C["ink"] if i==1 else C["line"]}; background: {C["raised"]}; border-radius: 12px; padding: 14px 16px; box-sizing: border-box') for i,q in enumerate(Q)])]
def li(xs,size=18): return d(f'margin: 0; padding-left: 22px; font-size: {size}px; line-height: 1.5; color: {C["ink"]}; display: flex; flex-direction: column; gap: 8px',*[f'<li>{x}</li>' for x in xs],tag='ul')
M1='1. Foundations'; L3='Language models'
def sheet(): return d('position: absolute; left: 0; right: 0; top: 0; bottom: 0; background: rgba(10, 14, 36, 0.55); display: flex; align-items: flex-end',col(14,row(0,t(26,800,'n-gram model',tag='h2'),icon(CLOSE,'Close meaning'),x='justify-content: space-between'),t(18,400,'A language model that predicts the next word by counting what followed the last few words.'),t(18,400,'“n” is the number of words in each group. A 2-gram uses one earlier word to predict the next.'),btn('Got it',full=True),x=f'background: {C["page"]}; border-radius: 24px 24px 0 0; padding: 20px 20px 28px; width: 100%; box-sizing: border-box'))
ans_t='Your guess, “server”, is possible. The model expects “tests” more.'
S=[('Main','Home, laptop',1366,0,LIGHT,lambda:home(0)),
('LaptopIdea','Lesson 4, the idea',1366,768,LIGHT,lambda:lap(M1,3,9,idea_l(),[t(16,600,'Six lines from a build log','quiet'),logs(),d(f'height: 2px; background: {C["line"]}'),t(16,600,'What follows “build”?','quiet'),count()],part=.5)),
('LaptopTry','Lesson 4, try it',1366,768,LIGHT,lambda:lap(M1,4,9,[t(40,800,'Predict before you look',tag='h1'),t(18,400,'You chose “server”. A large language model does the same job, but it scores every token it knows, not only four.'),t(18,400,f'A {term("token")} is a small piece of text, often a word or part of a word.'),t(18,400,'Add the token and look again. The new text changes what is likely next.')],[toks(34,S5+[('','slot')],5),t(19,600,ans_t),bars(NEXT,9,18,'server',46),row(12,btn('Add “tests”'),btn('Start again','line')),note('Simplified example. These numbers are not from a real model.')])),
('LaptopCode','Lesson 4, in code',1366,768,LIGHT,lambda:lap(M1,7,9,[t(40,800,'A small language model',tag='h1'),t(18,400,'This is the counting model from topic 3. It saves how often each word follows another.'),t(18,400,'An LLM replaces this table with a neural network. The table knows only word pairs it has seen. The network can handle text it has never seen.')],[tabs('TypeScript','Python'),codebox(),panel_out()])),
('LaptopAttention','Lesson 7, attention',1366,768,LIGHT,lambda:lap('2. Inside the transformer',4,9,att_l(),att_r())),
('LaptopDark','Lesson 7, dark',1366,768,DARK,lambda:lap('2. Inside the transformer',4,9,att_l(),att_r())),
('HomeLaptopDark','Home, dark',1366,H.get('Main',0),DARK,lambda:home(0)),
('LaptopTryDark','Lesson 4, try it, dark',1366,768,DARK,None),
('HomePhone','Home, phone',390,0,LIGHT,lambda:home(1)),
('PhoneQuestion','The question',390,844,LIGHT,lambda:ph(1,9,[note('Lesson 4. Language models'),t(38,800,'How can a program write a sentence nobody wrote before?',tag='h1'),t(19,400,'An LLM does not keep a list of ready answers. It builds each answer one small piece at a time.'),panel(toks(20,S5+[('tests','ai'),('timed','ai'),('out','ai')])),t(18,400,'In this lesson you will see how it chooses each piece, and build a tiny version yourself.'),note('Needed first: lessons 1 to 3')],'Start',back=False)),
('PhoneIdea','The idea',390,844,LIGHT,lambda:ph(3,9,[t(32,800,'Start by counting',tag='h1'),panel(logs(False),x='gap: 14px; padding: 16px 20px'),count(),t(18,400,f'“failed” follows “build” 3 times out of 6, so its chance is 50%. This is an {term("n-gram model")}.')],part=.5)),
('PhoneTerm','Tap a term',390,844,LIGHT,lambda:ph(3,9,[t(32,800,'Start by counting',tag='h1'),panel(logs(False),x='gap: 14px; padding: 16px 20px'),count(),t(18,400,f'“failed” follows “build” 3 times out of 6, so its chance is 50%. This is an {term("n-gram model")}.')],over=sheet(),part=.5)),
('PhoneTry','Try it: predict',390,844,LIGHT,lambda:ph(4,9,[t(32,800,'Predict before you look',tag='h1'),panel(toks(26,S5+[('','slot')]),t(18,600,'Which token comes next?'),opts()),t(18,400,'Choose one to see what the model expects.'),note('Simplified example')])),
('PhoneAnswer','Try it: reveal',390,844,LIGHT,lambda:ph(4,9,[t(32,800,'Predict before you look',tag='h1'),panel(toks(26,S5+[('','slot')]),t(18,600,ans_t),bars(NEXT,9,17,'server'),btn('Add “tests”',full=True)),note('Simplified example')])),
('PhoneQuiz','Check yourself',390,844,LIGHT,lambda:ph(8,9,[note('Question 1 of 3'),t(28,800,'How does an LLM choose what to write next?',tag='h1')]+quiz(1))),
('PhoneSummary','Explain it in one minute',390,844,LIGHT,lambda:ph(9,9,[t(32,800,'Explain it in one minute',tag='h1'),li(['A language model gives every token a chance of coming next.','An n-gram model gets the chances by counting.','An LLM gets them from a neural network, so it can handle new text.','One token is picked, added, and the process repeats.']),col(8,t(17,600,'New terms'),toks(17,[('token','open'),('n-gram model','open'),('probability','open')],6)),col(4,t(17,600,'Learn more'),d(f'color: {C["ink"]}; font-size: 18px; font-weight: 600; line-height: 1.35; min-height: 44px; display: flex; align-items: center','Introduction to LLMs, by Google',tag='a',attr='href="https://developers.google.com/machine-learning/crash-course/llm"'),note('Free course. Goes further into n-grams and context.')),note('Sources and last checked date')],'Next: Tokenization')),
('PhoneDark','Attention, dark',390,844,DARK,lambda:ph(4,9,[t(32,800,'What “overloaded” looks at',tag='h1'),tabs('overloaded','malformed'),panel(attn(True),x='gap: 10px; padding: 18px 16px'),t(18,400,'A server can be overloaded, so “server” gets the most weight.'),note('Simplified example')])),
('Tablet','Lesson 4, tablet',820,1180,LIGHT,lambda:tab()),
('PhoneAnswerDark','Try it: reveal, dark',390,844,DARK,None)]
S.insert([e[0] for e in S].index('LaptopTryDark')+1,('LaptopTopics','All topics, laptop',1366,768,LIGHT,lambda:lap(M1,4,9,[t(40,800,'Predict before you look',tag='h1'),t(18,400,'You chose “server”. A large language model does the same job, but it scores every token it knows, not only four.')],[toks(34,S5+[('','slot')],5),t(19,600,ans_t),bars(NEXT,9,18,'server',46)],over=d('position: absolute; left: 0; right: 0; top: 0; bottom: 0; background: rgba(10, 14, 36, 0.55); display: flex; justify-content: flex-end',col(10,row(0,t(26,800,'Language models',tag='h2'),icon(CLOSE,'Close topic list'),x='justify-content: space-between'),note('Choose any topic. Your place is saved.'),topics(0),x=f'background: {C["page"]}; width: 500px; box-sizing: border-box; padding: 24px 24px 24px 32px')))))
S.append(('PhoneTopics','All topics, phone',390,844,LIGHT,lambda:col(10,row(0,t(28,800,'Language models',tag='h1'),icon(CLOSE,'Close topic list'),x='justify-content: space-between'),note('Choose any topic. Your place is saved.'),topics(1),x='height: 844px; box-sizing: border-box; padding: 16px 12px 24px 20px')))
DRAW={e[0]:e[5] for e in S}
S=[e[:5]+(e[5] or DRAW[e[0][:-4]],) for e in S]
def panel_out(): return row(14,note('Result'),toks(17,[('failed: 3','ai'),('passed: 2','ai'),('finished: 1','ai')]))
def att_l(): return [t(40,800,'Each token looks back',tag='h1'),t(18,400,'What was overloaded: the server or the request? You know at once. The model has to work it out.'),t(18,400,f'{term("Attention")} gives every earlier token a weight. A bigger weight means that token adds more to the meaning of the current one.'),t(18,400,'A model that writes text can look only at earlier tokens, never at later ones.')]
def att_r(): return [t(16,600,'Change the last word','quiet'),tabs('overloaded','malformed'),attn(),t(18,600,'A server can be overloaded, so “server” gets 52% of the weight.'),note('Simplified example, with one attention head. The weight a token gives itself is left out.')]
def tab():
    return d('height: 1180px; display: flex; flex-direction: column',row(16,icon(CLOSE,'Close lesson'),bar(4,9),t(16,400,'Topic 4 of 9','quiet'),icon(LIST,'Show all topics'),x='height: 76px; flex: none; padding: 0 24px'),
     col(24,t(48,800,'Predict before you look',tag='h1'),t(20,400,'A large language model scores every token it knows, not only four. Add the token and look again: the new text changes what is likely next.'),panel(toks(32,S5+[('','slot')],5),t(20,600,ans_t),bars(NEXT,9,19,'server',54),row(12,btn('Add “tests”'),btn('Start again','line')),note('Simplified example. These numbers are not from a real model.'),x='padding: 32px; gap: 22px'),x='flex: 1 1 0; padding: 0 64px; justify-content: center'),
     row(12,btn('Back','line'),btn('Continue',x='flex: 1 1 0'),x='flex: none; padding: 16px 64px 36px'))
os.makedirs('project',exist_ok=True)
ROW2=H.get('Main',3000)+420
boards={};x=0;prev=None
for n,title,w,h,theme,f in S:
    C=theme; h=h or H.get(n,3000)
    if (w==1366)!=prev: x=0; prev=w==1366
    y=0 if prev else ROW2
    body=f'<div style="width: {w}px; min-height: {h}px; box-sizing: border-box; background: {C["page"]}; color: {C["ink"]}; font-family: \'Atkinson Hyperlegible Next\', system-ui, sans-serif">{f()}</div>'
    html=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&amp;display=swap">
<style>
body{{margin:0}}
a{{color:{C["ink"]}}}a:hover{{color:{C["quiet"]}}}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
    html=re.sub(r'[; ]+"(?=[ >])','"',html); html=re.sub(r';( *;)+',';',html)
    open(f'project/{n}.dc.html','w').write(html); boards[f'{n}.dc.html']=dict(x=x,y=y,w=w,h=h,title=title); x+=w+80
json.dump({"v":3,"createdOnFiles":{"v":1,"at":"2026-12-17T02:00:00Z"},"title":"AI lessons app design","launch":{"view":"canvas"},"pages":[],"boards":boards,"order":list(boards),"notes":{"t1":{"x":0,"y":-260,"text":"Laptop","kind":"title1","maxW":1366},"t2":{"x":0,"y":ROW2-260,"text":"Phone and tablet","kind":"title1","maxW":1800}},"designSystems":[]},open('project/canvas.json','w'),indent=1)
