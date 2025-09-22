import './globals.css'
import Navbar from '../components/Navbar'


export const metadata = {
title: 'EntrenaConSentido — Coaching online',
description: 'Entrenador personal online: planes de nutrición y entrenamiento flexibles para resultados reales.',
}


export default function RootLayout({ children }) {
return (
<html lang="es">
<body className="scroll-smooth">
<Navbar />
{children}
</body>
</html>
)
}