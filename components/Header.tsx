'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
export default function Header(){
 const [open,setOpen]=useState(false);
 const links=[['Home','/'],['Our Farm','/farm'],['Products','/products'],['Journal','/blog'],['Contact','/contact']];
 return <header className="site-header"><Link href="/" className="brand"><img src="/logo.svg" alt="T.M.K Farm logo"/><span>T.M.K <small>FARM</small></span></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><nav className={open?'nav open':'nav'}>{links.map(([name,url])=><Link key={url} href={url} onClick={()=>setOpen(false)}>{name}</Link>)}</nav><a className="header-call" href="https://wa.me/254705277454" target="_blank" rel="noreferrer">WhatsApp <span>0705 277 454</span></a></header>
}
