"use client";
import { useState } from "react";

function Comparison({name,label,ratio}:{name:string,label:string,ratio:string}) {
  const [split,setSplit]=useState(50);
  const left=split+"%";
  const fill={position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain",pointerEvents:"none"} as const;
  return <div className="col-lg-4 col-md-12 mb-60" style={{alignSelf:"center",flexGrow:Number(ratio)}}>
    <div style={{position:"relative",aspectRatio:ratio,borderRadius:10,overflow:"hidden",maxWidth:name==="design"?760:540,margin:"auto",background:"#112447"}}>
      <img style={fill} src={`/cases/${name}-a.webp`} alt={label+" after"} />
      <img style={{...fill,clipPath:`inset(0 ${100-split}% 0 0)`}} src={`/cases/${name}-b.webp`} alt={label+" before"} />
      <div aria-hidden style={{position:"absolute",height:"100%",left,width:3,transform:"translateX(-50%)",background:"#fff9"}}>
        <span style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",width:28,height:28,borderRadius:"50%",background:"#002877",border:"3px solid white",boxShadow:"0 1px 6px #0005"}}/>
      </div>
      <input type="range" aria-label={"Compare "+label} aria-valuetext={split+"% before, "+(100-split)+"% after"} min={0} max={100} value={split} onChange={e=>setSplit(+e.target.value)}
        style={{...fill,opacity:0,pointerEvents:"auto",cursor:"ew-resize",touchAction:"pan-y",margin:0,padding:0}}
        onFocus={e=>e.currentTarget.parentElement!.style.outline="2px solid #002877"} onBlur={e=>e.currentTarget.parentElement!.style.outline=""}/>
    </div>
  </div>
}
export default function Comparisons(){
  return <div className="row justify-content-center case-strip">
    <Comparison name="restore" label="restored smile" ratio="1.45"/>
    <Comparison name="design" label="smile design" ratio="3.36"/>
    <Comparison name="align" label="Invisalign" ratio="1.37"/>
  </div>
}
