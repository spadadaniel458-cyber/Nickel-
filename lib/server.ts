import {createClient} from '@supabase/supabase-js';
import {createHmac,timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
export function db(){const u=process.env.SUPABASE_URL,k=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!u||!k)throw new Error('Supabase non configuré');return createClient(u,k,{auth:{persistSession:false}})}
export const COOKIE='cartelab_admin';
export function session(){const exp=String(Math.floor(Date.now()/1000)+8*3600);const secret=process.env.ADMIN_SESSION_SECRET||'';if(secret.length<32)throw new Error('ADMIN_SESSION_SECRET doit contenir 32 caractères minimum');return exp+'.'+createHmac('sha256',secret).update(exp).digest('hex')}
export function valid(value?:string){if(!value)return false;const [exp,sig]=value.split('.');const secret=process.env.ADMIN_SESSION_SECRET||'';if(!exp||Number(exp)<Date.now()/1000||secret.length<32)return false;try{return timingSafeEqual(Buffer.from(sig,'hex'),Buffer.from(createHmac('sha256',secret).update(exp).digest('hex'),'hex'))}catch{return false}}
export async function admin(){const c=await cookies();return valid(c.get(COOKIE)?.value)}
