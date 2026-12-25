import Link from "next/link";
import {languages,names,TOPICS} from "../lib/content";
import Legacy from "./Legacy";
const icons=[
["     # # ","    # #  ","     # # ","  #######  ","  #     ###","  #     # #","  #     ###","   ##### "," #########"],
[" ##     ## ","#  #####  #"," ######### "," ##  ##  # "," ## # # ## "," ###   ### "," ## # # ## "," ######### ","  ##   ##  "],
["   #####   ","   # ###   ","      ##   "," ####### ##","###     ###","## ####### ","   ##      ","   ### #   ","   #####   "],
[" # #   # # "," ###   ### ","  # ### #  "," ######### ","### ### ###","# ####### #","  #######  "," ## # # ## "," #  # #  # "]
];
export default function Home(){return <><Legacy/><header><nav><strong><b>❯_</b> LearnStack</strong><span className="grow"/><label>01 / LANGUAGES</label></nav></header>
<main className="home"><label>● &nbsp; INTERACTIVE CODE LAB</label><h1>Pick a language<span>.</span></h1><p>Read the code. Run a block. Watch each step.</p>
<div className="cards">{languages.map((l,i)=><Link key={l} href={'/'+l}>
<div>0{i+1} <span>↗</span></div>
<svg viewBox="0 0 11 9" aria-hidden>{icons[i].map((r,y)=>r.split('').map((c,x)=>c==='#'?<rect fill="currentColor" key={x} x={x} y={y} width="1.02" height="1.02"/>:null))}</svg>
<h2>{names[l]}</h2>{TOPICS.filter(t=>t.code[l]).length} topics</Link>)}</div>
</main></>}
