'use client';

export default function Landing() {
  return (
    <div style={{minHeight:'100dvh', background:'#f6f7f9', display:'grid', placeItems:'center', padding:'24px'}}>
      <div style={{
        width:'100%',
        maxWidth:840,
        background:'#ffffff',
        border:'1px solid #e6e8ec',
        borderRadius:16,
        padding:24,
        boxShadow:'0 6px 18px rgba(0,0,0,0.06)'
      }}>
        {/* Header with logo + title (more airy / premium) */}
        <div style={{
          display:'flex',
          gap:16,
          alignItems:'center',
          justifyContent:'flex-start',
          marginTop:24,
          marginBottom:28
        }}>
          <img
            src="/beer/foam-1.jpg"
            alt="Logo"
            width={64}
            height={64}
            style={{borderRadius:16, objectFit:'cover', boxShadow:'0 4px 12px rgba(0,0,0,0.15)'}}
          />
          <div>
            <div style={{fontWeight:800, fontSize:22, letterSpacing:.2}}>Ölradar / BeerRadar</div>
            <div style={{fontSize:14, color:'#6b7280'}}>Välj språk · Choose language</div>
          </div>
        </div>

        {/* Buttons with mild hover */}
        <div>
          <button
            onClick={() => window.location.href='/sv'}
            style={{
              width:'100%',
              padding:'16px 0',
              borderRadius:12,
              background:'#065f46',
              color:'#fff',
              fontWeight:700,
              border:'none',
              transition:'background 0.2s ease'
            }}
            onMouseEnter={(e)=>{ e.currentTarget.style.background = '#0a7a5f'; }}
            onMouseLeave={(e)=>{ e.currentTarget.style.background = '#065f46'; }}
          >
            Svenska
          </button>

          <button
            onClick={() => window.location.href='/en'}
            style={{
              width:'100%',
              padding:'16px 0',
              borderRadius:12,
              background:'#0f172a',
              color:'#fff',
              fontWeight:700,
              border:'none',
              marginTop:16,
              transition:'background 0.2s ease'
            }}
            onMouseEnter={(e)=>{ e.currentTarget.style.background = '#1e293b'; }}
            onMouseLeave={(e)=>{ e.currentTarget.style.background = '#0f172a'; }}
          >
            English
          </button>
        </div>

        <div style={{textAlign:'center', marginTop:16, fontSize:12, color:'#6b7280'}}>
          Du kan alltid byta via <code>/sv</code> eller <code>/en</code> i adressen.
        </div>
      </div>
    </div>
  );
}
