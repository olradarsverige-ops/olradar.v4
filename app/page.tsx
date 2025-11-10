'use client';
import Link from 'next/link';

export default function Page(){
  return (
    <div style={{minHeight:'100dvh', display:'grid', placeItems:'center', padding:20, background:'#f3f5f7'}}>
      <div style={{maxWidth:720, width:'100%', background:'#fff', border:'1px solid #e5e7eb', borderRadius:16, padding:24, boxShadow:'0 2px 8px rgba(0,0,0,.06)'}}>
        <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:14}}>
          <img src="/beer/foam-1.jpg" width={56} height={56} style={{borderRadius:12, objectFit:'cover'}} alt="beer"/>
          <div>
            <div style={{fontWeight:800, fontSize:22}}>Ölradar / BeerRadar</div>
            <div style={{color:'#6b7280'}}>Välj språk · Choose language</div>
          </div>
        </div>

        <div style={{display:'grid', gap:12}}>
          <Link href="/sv" style={{textAlign:'center', padding:'14px 16px', borderRadius:12, background:'#065f46', color:'#fff', fontWeight:700, textDecoration:'none'}}>Svenska</Link>
          <Link href="/en" style={{textAlign:'center', padding:'14px 16px', borderRadius:12, background:'#1f2937', color:'#fff', fontWeight:700, textDecoration:'none'}}>English</Link>
        </div>

        <div style={{marginTop:12, fontSize:12, color:'#6b7280', textAlign:'center'}}>
          Du kan alltid byta via /sv eller /en i adressen.
        </div>
      </div>
    </div>
  );
}
