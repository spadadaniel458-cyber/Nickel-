import './globals.css';import type {Metadata} from 'next';import {Header,Footer} from '@/components/Shell';
export const metadata:Metadata={title:'CarteLab — Prototype indépendant',description:'Galerie et parcours de démonstration fictifs.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fr"><body><Header/><main>{children}</main><Footer/></body></html>}
