"use client";
import {useEffect} from "react";
import {TOPICS,type Lang} from "../lib/content";
export default function Legacy(){
 useEffect(()=>{
 const id=new URLSearchParams(location.search).get("share");
 if(id&&/^[a-f0-9]{12}$/.test(id))fetch("/api/share/"+id).then(r=>r.json()).then(v=>{
 const t=TOPICS.find(t=>t.id===v.visual?.topic);
 if(t&&Object.hasOwn(t.code,v.language))location.replace("/"+(v.language as Lang)+"/"+t.id+"?share="+id)
 }).catch(()=>{})
 },[]);
 return null
}
