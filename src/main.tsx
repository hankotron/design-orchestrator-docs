import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {pages,project,workflow} from './content/project';
import './style.css';
type Theme='system'|'light'|'dark';
const nextTheme:Record<Theme,Theme>={system:'light',light:'dark',dark:'system'};
const themeLabel:Record<Theme,string>={system:'Auto',light:'Light',dark:'Dark'};
const pad=(n:number)=>String(n).padStart(2,'0');
function App(){
const [id,setId]=useState(()=>location.hash.slice(1)||'overview');
const [menu,setMenu]=useState(false);
const [theme,setTheme]=useState<Theme>(()=>(localStorage.getItem('theme') as Theme)||'system');
useEffect(()=>{if(theme==='system'){delete document.documentElement.dataset.theme;localStorage.removeItem('theme')}else{document.documentElement.dataset.theme=theme;localStorage.setItem('theme',theme)}},[theme]);
useEffect(()=>{const change=()=>{setId(location.hash.slice(1)||'overview');setMenu(false);window.scrollTo(0,0)};addEventListener('hashchange',change);return()=>removeEventListener('hashchange',change)},[]);
const index=pages.findIndex(p=>p.id===id);const current=index<0?0:index;const page=pages[current];
const next=pages[(current+1)%pages.length];
const [eyebrowNumber,eyebrowLabel]=page.eyebrow.includes(' / ')?page.eyebrow.split(' / '):['',page.eyebrow];
useEffect(()=>{document.title=`${page.label} — AI Design Orchestrator`},[page]);
return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById("main")?.focus();document.getElementById("main")?.scrollIntoView();}}>Skip to content</a>
<aside className={menu?'sidebar open':'sidebar'}>
<a className="brand" href="#overview"><span className="mark">AI Design</span><span className="brand-name">Orchestrator</span></a>
<div className="workspace"><span>Fieldnotes</span><span>v1.0</span></div>
<nav aria-label="Main navigation">{pages.map((p,i)=><a key={p.id} href={`#${p.id}`} aria-current={page.id===p.id?'page':undefined}><span className="nav-number">{pad(i+1)}</span>{p.label}</a>)}</nav>
<div className="sidebar-note"><span className="status"><span className="dot"/>A project in formation</span><p>Explore the idea.<br/>Make the case.<br/>Learn by building.</p></div>
<div className="owner"><span className="avatar">HT</span><div>{project.owner}<small>Personal working reference</small></div></div>
</aside>
<div className="shell">
<header><span className="breadcrumb">Fieldnotes <span>/</span> <strong>{page.label}</strong></span><span className="header-actions"><span className="private">Private · Local only</span><button className="theme" onClick={()=>setTheme(nextTheme[theme])} aria-label={`Colour theme: ${themeLabel[theme]}. Switch to ${themeLabel[nextTheme[theme]]}`}><span className={`theme-icon ${theme}`} aria-hidden="true"/>{themeLabel[theme]}</button></span><button className="menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Toggle navigation">Menu</button></header>
<main id="main" tabIndex={-1}>
<div className="page-head">
<div className="topline"><span className="eyebrow">{eyebrowNumber&&<span className="eyebrow-number">{eyebrowNumber}</span>}<span className="eyebrow-label">{eyebrowLabel}</span></span><span className="updated">Updated {page.updated}</span></div>
<h1>{page.title}</h1>
<p className="lede">{page.description}</p>
</div>
{page.id==='overview'&&<><dl className="overview-strip"><div><dt>Stage</dt><dd><span className="dot"/>Preparation</dd></div><div><dt>Timebox</dt><dd>6 active weeks</dd></div><div><dt>North star</dt><dd>Useful enough to reuse</dd></div></dl>
<figure className="hero-diagram" aria-label={`The core loop: ${workflow.map(s=>s.title).join(", ")}`}><figcaption className="diagram-label"><span>The core loop</span><span>Human judgement, carried forward</span></figcaption><ol className="loop">{workflow.map((s,i)=><li key={s.title} className={i===2?'loop-node focus':'loop-node'}><small>{pad(i+1)}</small><strong>{s.title}</strong></li>)}</ol><div className="return-line"><span>↺</span> Accept the deliverable; repeat with preserved context</div></figure></>}
<div className="body-grid"><article>{page.sections.map((s,i)=><section id={`section-${i}`} key={s.title}><div className="section-heading"><span>{pad(i+1)}</span><h2>{s.title}</h2></div>{s.paragraphs?.map(t=><p key={t}>{t}</p>)}{s.items&&<div className={s.items.length%2===0&&s.items.length<=4?'cards two':'cards'}>{s.items.map(item=><div className="card" key={item.title}>{item.tag&&<span className="tag">{item.tag}</span>}<h3>{item.title}</h3><p>{item.text}</p></div>)}</div>}</section>)}</article>
<aside className="toc"><span className="toc-label">On this page</span><ol>{page.sections.map((s,i)=><li key={s.title}><a href={`#section-${i}`} onClick={e=>{e.preventDefault();document.getElementById(`section-${i}`)?.scrollIntoView({behavior:'smooth'});}}><span>{s.title}</span><span className="toc-number">{current+1}.{i+1}</span></a></li>)}</ol><div className="margin-note"><span>Working document</span><p>Accepted model.<br/>Workflow validation pending.</p></div></aside></div>
<nav className="page-bottom" aria-label="Pagination"><span>AI Design Orchestrator <small>/ Private fieldnotes</small></span><a href={`#${next.id}`}><small>Next</small><strong>{next.label} <span aria-hidden="true">→</span></strong></a></nav>
</main></div></>}
createRoot(document.getElementById('root')!).render(<App/>);
