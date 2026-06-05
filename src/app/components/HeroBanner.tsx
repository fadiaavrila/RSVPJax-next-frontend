"use client";

export default function HeroBanner() {
  const scrollToForm = () => {
    document.getElementById("pilih-member")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="invitation-splash">
      <div className="splash-left" style={{ position: 'relative' }}>
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <p className="splash-label">RSVP</p>
          <h1 className="splash-script">Jaxlab</h1>
          <div style={{ marginTop: '24px' }}>
            <button type="button" onClick={scrollToForm} style={{
              padding: '12px 32px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              fontWeight: '700',
              fontSize: '15px',
              border: '1px solid rgba(255,255,255,0.3)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backdropFilter: 'blur(4px)'
            }} onMouseOver={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
            }} onMouseOut={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
            }}>
              Mulai RSVP
            </button>
          </div>
        </div>

        {/* Garis Gelombang SVG di Bagian Bawah KIRI (WARNA HIJAU - TINGGI) */}
        <svg style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '200px',
          zIndex: 1
        }} viewBox="0 0 1200 200" preserveAspectRatio="none">
          <path
            d="M0,100V200H1200V100c-50,0-100,50-150,50s-100-50-150-50-100,50-150,50-100-50-150-50-100,50-150,50-100-50-150-50"
            fill="var(--primary-green)"
            stroke="none"
          ></path>
        </svg>
      </div>

      <div className="splash-right" style={{ position: 'relative', backgroundImage: 'url(/JarolivaOrganic_1.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>

        {/* Shape putih LEBIH TINGGI agar semua tulisan masuk */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          zIndex: 3
        }}>
          <svg viewBox="0 0 1200 600" preserveAspectRatio="none" style={{ width: '100%', height: '600px', display: 'block' }}>
            <path
              d="M0,280 Q200,160 400,280 T800,280 T1200,280 L1200,600 L0,600 Z"
              fill="var(--background-section)"
            />
          </svg>

          {/* Konten DALAM shape putih - semua berada di dalam area putih */}
          <div style={{
            position: 'absolute',
            top: '400px',
            left: 0,
            width: '100%',
            padding: '0 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 4
          }}>
            <h2 style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: '48px',
              color: 'var(--primary-green)',
              margin: '0 0 4px 0',
              textAlign: 'center',
              textShadow: '1px 1px 3px rgba(255,255,255,0.5)'
            }}>RSVP</h2>

            <p style={{
              fontSize: '20px',
              color: 'var(--text-dark)',
              margin: '8px 0 16px 0',
              fontWeight: '600'
            }}>10 Juny 2026</p>

            {/* Counter boxes */}
            <div style={{ display: 'flex', gap: '16px' }}>
              {['00', '00', '00', '00'].map((num, idx) => (
                <div key={idx} style={{
                  width: '55px',
                  height: '55px',
                  border: '2px solid var(--primary-green)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'white',
                  fontWeight: '900',
                  fontSize: '22px',
                  color: 'var(--primary-green)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}>
                  {num}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
