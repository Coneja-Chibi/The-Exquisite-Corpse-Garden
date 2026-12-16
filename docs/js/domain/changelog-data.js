import { changeScopes } from './change-scopes.js?v=46163b74f096b0a5';
export const MAX_CHANGELOG_BYTES=4*1024*1024;
const fail=()=>{throw Error('Invalid changelog data');};
const object=(value,keys)=>{
  if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(key=>!keys.includes(key))||keys.some(key=>!Object.hasOwn(value,key)))fail();
};
const string=(value,max=3000)=>{if(typeof value!=='string'||!value.length||value.length>max)fail();};
const id=value=>{string(value,100);if(!/^[a-zA-Z0-9_-]+$/.test(value))fail();};
const integer=(value,max=10000)=>{if(!Number.isSafeInteger(value)||value<0||value>max)fail();};
const list=(value,max)=>{if(!Array.isArray(value)||value.length>max)fail();};
const counts=value=>{object(value,['prompts','regex']);integer(value.prompts);integer(value.regex);};

export function decodeChangelog(data){
  object(data,['schemaVersion','versions','comparisons','artwork','notes']);
  if(data.schemaVersion!==3)fail();
  list(data.versions,20);list(data.comparisons,400);list(data.artwork,512);
  const versions=new Set(),art=new Set(),pairs=new Set();
  for(const v of data.versions){
    object(v,['id','label','date','status','url','edition']);id(v.id);string(v.label,100);string(v.status,100);
    if(!['st','rc',null].includes(v.edition))fail();
    if(!/^\d{4}-\d{2}-\d{2}$/.test(v.date)||versions.has(v.id))fail();
    if(v.url!==null&&!/^https:\/\/github\.com\/Coneja-Chibi\/The-Exquisite-Corpse-Garden\/tree\/[a-f0-9]{40}$/.test(v.url))fail();
    versions.add(v.id);
  }
  for(const a of data.artwork){
    object(a,['id','title','meaning','tone','label','tier','sheet','cell','width','height','path']);
    id(a.id);string(a.title,200);string(a.meaning,500);string(a.label,100);
    if(art.has(a.id)||!['A','D'].includes(a.tier)||!['teal','blue','green','coral','gold'].includes(a.tone))fail();
    if(!/^(small|system)-\d{2}$/.test(a.sheet)||a.path!=='assets/changelog/'+a.sheet+'.png')fail();
    integer(a.width,4096);integer(a.height,4096);
    object(a.cell,['column','row','columns','rows','x','y','width','height']);
    for(const n of Object.values(a.cell))integer(n,4096);
    const c=a.cell;
    if(!c.width||!c.height||c.x+c.width>a.width||c.y+c.height>a.height||c.column>=c.columns||c.row>=c.rows)fail();
    art.add(a.id);
  }
  list(data.notes,40000);
  for(const e of data.notes){
    object(e,['id','title','kind','scope','sources','icon','type','before','after']);id(e.id);string(e.title,200);string(e.before);string(e.after);
    if(!changeScopes.some(x=>x.id===e.scope))fail();
    list(e.sources,256);if(!e.sources.length)fail();
    for(const source of e.sources){object(source,['id','name']);id(source.id);string(source.name,300);}
    if(!art.has(e.icon)||!['prompts','regex','settings','categories'].includes(e.kind)||!['added','removed','edited'].includes(e.type))fail();
  }
  for(const c of data.comparisons){
    object(c,['from','to','sourceChanges','before','after','entries']);
    if(!versions.has(c.from)||!versions.has(c.to)||pairs.has(c.from+':'+c.to))fail();
    integer(c.sourceChanges);counts(c.before);counts(c.after);list(c.entries,512);
    const entries=new Set();
    for(const index of c.entries){
      integer(index,data.notes.length-1);
      const id=data.notes[index].id;
      if(entries.has(id))fail();
      entries.add(id);
    }
    pairs.add(c.from+':'+c.to);
  }
  if(!versions.size||pairs.size!==versions.size**2)fail();
  return data;
}
