'use client'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'


const links = [
{href: '#beneficios', label: 'Beneficios'},
{href: '#como-trabajo', label: 'Cómo trabajo'},
{href: '#planes', label: 'Planes'},
{href: '#testimonios', label: 'Testimonios'},
{href: '#faq', label: 'FAQ'},
{href: '#contacto', label: 'Contacto'},
]


export default function Navbar(){
const [open,setOpen] = useState(false)


return (
<nav className="bg-white shadow sticky top-0 z-50">
<div className="container flex justify-between items-center py-4">
<a href="#" className="font-bold text-xl text-blue-600">EntrenaConSentido</a>
<div className="hidden md:flex gap-6">
{links.map(link => (
<a key={link.href} href={link.href} className="hover:text-blue-600">{link.label}</a>
))}
</div>
<button className="md:hidden" onClick={()=>setOpen(!open)}>
{open ? <X /> : <Menu />}
</button>
</div>
{open && (
<div className="md:hidden bg-white border-t">
{links.map(link => (
<a key={link.href} href={link.href} className="block px-4 py-2 hover:bg-slate-100" onClick={()=>setOpen(false)}>
{link.label}
</a>
))}
</div>
)}
</nav>
)
}