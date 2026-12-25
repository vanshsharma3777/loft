import {languages,TOPICS,type Lang} from "../../../lib/content";
import {notFound} from "next/navigation";
import Lesson from "../../Lesson";
export function generateStaticParams(){return languages.flatMap(lang=>TOPICS.filter(t=>t.code[lang]).map(t=>({lang,topic:t.id})))}
export default async function Page({params}:{params:Promise<{lang:Lang,topic:string}>}){
 const {lang,topic}=await params;
 const index=TOPICS.findIndex(t=>t.id===topic);
 if(!languages.includes(lang)||index<0||!TOPICS[index].code[lang])notFound();
 return <Lesson key={lang+topic} index={index} lang={lang}/>
}
