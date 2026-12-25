import {languages,names,TOPICS,type Lang} from "../../lib/content";
import Link from "next/link";
import {notFound} from "next/navigation";
export function generateStaticParams(){return languages.map(lang=>({lang}))}
export default async function Topics({params}:{params:Promise<{lang:Lang}>}){
 const {lang}=await params;
 if(!languages.includes(lang))notFound();
 return <><header><nav><Link href="/">← All languages</Link><span className="grow"/><label>02 / TOPICS</label></nav></header>
 <main className="home"><label>● {names[lang]}</label><h1>Choose a topic<span>.</span></h1>
 {TOPICS.filter(t=>t.code[lang]).map((t,i)=><Link className="row topic" key={t.id} href={'/'+lang+'/'+t.id}><div><em>0{i+1}</em>{t.title}<p>{t.id==='loops'&&lang==='java'?'for · enhanced for · while · do … while':t.realWorld}</p></div><span>↗</span></Link>)}</main></>
}
