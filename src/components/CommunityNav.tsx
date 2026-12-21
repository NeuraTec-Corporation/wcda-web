"use client";
import {useState} from "react";

export default function CommunityNav() {
  const [open,setOpen] = useState(false);
  return <>
    <li className="nav-item"><a className="nav-link" href="insurance-plans.html">Insurance &amp; Plans</a></li>
    <li className="nav-item wcda-community" onBlur={event=>{
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event=>{
      if (event.key === "Escape") {
        setOpen(false);
        event.currentTarget.querySelector("button")?.focus();
      }
    }}>
      <button type="button" className="nav-link" aria-expanded={open} aria-controls="community-menu"
        onClick={()=>setOpen(!open)}>Community &amp; Smiles ⌄</button>
      <ul id="community-menu" hidden={!open}>
        <li><a href="outreach.html">Outreach</a></li>
        <li><a href="gallery-image.html">Gallery</a></li>
        <li><a href="before-after.html">Before &amp; After</a></li>
      </ul>
    </li>
  </>;
}
