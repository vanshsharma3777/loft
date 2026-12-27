import {redirect,notFound} from "next/navigation"
import {LANGS,type Lang} from "@/lib/content"
export default async function Page({params,searchParams}:{params:Promise<{lang:Lang,topic?:string}>,searchParams:Promise<{share?:string}>}){
 const {lang,topic}=await params
 if(!LANGS.includes(lang))notFound()
 const {share}=await searchParams
 redirect((share?"/s/"+encodeURIComponent(share):"/learn"+(topic?"/"+encodeURIComponent(topic):""))+"?lang="+lang)
}
