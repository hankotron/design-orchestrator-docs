export type Section = { title: string; paragraphs?: string[]; items?: {title:string; text:string; tag?:string}[] };
export type Page = {id:string; label:string; eyebrow:string; title:string; description:string; updated:string; sections:Section[]};
type Document = Page & {status?:string; date?:string; supersedes?:string};
// Private content is included in the browser bundle. A public build needs its own allowlist.
const files = import.meta.glob('../../content/**/*.md', {query:'?raw', import:'default', eager:true}) as Record<string,string>;
// Deliberately small Markdown subset: JSON-valued front matter, ## sections,
// ### cards (optional [tag]), and paragraphs. React escapes all content.
function parse(source:string):Document {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if(!match) throw new Error('Content requires front matter');
  const meta:Record<string,string> = {};
  for(const line of match[1].split(/\r?\n/)) { const split=line.indexOf(':'); if(split<1) throw new Error('Invalid metadata'); meta[line.slice(0,split)]=JSON.parse(line.slice(split+1)); }
  for(const key of ['id','label','eyebrow','title','description','updated']) if(!meta[key]) throw new Error(`Missing content metadata: ${key}`);
  const sections:Section[]=[];let section:Section|undefined;let item:{title:string;text:string;tag?:string}|undefined;
  for(const block of match[2].trim().split(/\r?\n\s*\r?\n/)) {
    if(block.startsWith('## ')){section={title:block.slice(3).trim(),paragraphs:[]};sections.push(section);item=undefined;}
    else if(block.startsWith('### ')){if(!section)throw new Error('Card needs section');const heading=block.slice(4).trim().match(/^(.*?)(?: \[([^\]]+)\])?$/)!;item={title:heading[1],tag:heading[2],text:''};(section.items??=[]).push(item);}
    else {if(!section)throw new Error('Paragraph needs section');if(item)item.text+=(item.text?'\n\n':'')+block;else section.paragraphs!.push(block);}
  }
  return {...meta,sections} as Document;
}
const order=['overview','strategy','experience','roadmap','learnings'];
export const pages:Page[]=order.map(id=>parse(files[`../../content/${id}.md`]));
export const decisions=Object.entries(files).filter(([path])=>path.includes('/decisions/')).map(([,source])=>parse(source)).sort((a,b)=>(b.date??'').localeCompare(a.date??'')||a.id.localeCompare(b.id));
const learnings=pages.find(p=>p.id==='learnings')!;
learnings.sections.splice(1,0,...decisions.map(d=>({title:d.title,paragraphs:[`Status: ${d.status}. Date: ${d.date}. ${d.description}`,`Supersedes: ${d.supersedes??'None'}`],items:d.sections.map(s=>({title:s.title,text:(s.paragraphs??[]).join('\n\n')}))})));
export const workflow=pages.find(p=>p.id==='experience')!.sections.find(s=>s.title==='The recurring loop')!.items!;
export const project={name:'AI Design Orchestrator',owner:'Henry Tapia',updated:'11 November 2026',status:'Preparation · PoC',visibility:'private' as const};
