/* A glossy desktop display and phone showing the AlphaVector portal. Drawn in code so it stays sharp
   and follows the page; raw colours are allowed in this folder. Fills its parent. */
const silver = 'linear-gradient(165deg, #f6f6f8 0%, #cfd1d6 45%, #e9eaed 70%, #b9bcc3 100%)'
const glare = 'linear-gradient(115deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0) 36%, rgba(255,255,255,0) 64%, rgba(255,255,255,0.08) 100%)'

export default function AlphaVectorMock({ label }: { label?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden flex items-center" style={{ background: '#1c1f25' }} aria-hidden="true">
      <div className="absolute inset-0" style={{ opacity: 0.07, backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(55% 60% at 42% 55%, rgba(200,245,90,0.20), rgba(200,245,90,0) 70%)' }} />
      {label && <span className="absolute left-5 top-4 font-mono text-t-tiny tracking-overline uppercase" style={{ color: '#C8F55A' }}>{label}</span>}

      <div className="relative w-full" style={{ aspectRatio: '16 / 10' }}>
        {/* display */}
        <div className="absolute" style={{ left: '5%', top: '17%', width: '66%', filter: 'drop-shadow(0 28px 34px rgba(0,0,0,0.55))' }}>
          <div style={{ background: silver, borderRadius: 16, padding: '1.8% 1.8% 0', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.7), inset 0 -2px 4px rgba(0,0,0,0.18)' }}>
            <div className="relative overflow-hidden" style={{ aspectRatio: '16 / 9', background: '#000', borderRadius: 6, boxShadow: '0 0 0 3px #08090b' }}>
              <img src="/images/alphavector/av-desktop.webp" alt="" loading="lazy" className="ui-shot absolute inset-0 w-full h-full object-cover" style={{ filter: 'none' }} />
              <div className="absolute inset-0" style={{ background: glare }} />
            </div>
            <div style={{ height: 0, paddingBottom: '5.6%' }} />
          </div>
          <div style={{ margin: '0 auto', width: '15%', height: 0, paddingBottom: '7%', background: 'linear-gradient(90deg, #a9acb3, #eceef1 45%, #b4b7be)', clipPath: 'polygon(16% 0, 84% 0, 100% 100%, 0 100%)' }} />
          <div style={{ margin: '0 auto', width: '28%', height: 0, paddingBottom: '1.6%', background: 'linear-gradient(180deg, #f0f1f3, #a4a7ae)', borderRadius: '999px 999px 8px 8px' }} />
        </div>

        {/* phone */}
        <div className="absolute" style={{ right: '8%', bottom: '8%', width: '18%', filter: 'drop-shadow(0 24px 28px rgba(0,0,0,0.6))' }}>
          <div className="relative" style={{ background: 'linear-gradient(145deg, #8d9097 0%, #2a2c31 28%, #1b1c20 60%, #7d8087 100%)', borderRadius: '17% / 8.2%', padding: '3.4%', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35)' }}>
            <div className="relative overflow-hidden" style={{ aspectRatio: '0.54', background: '#000', borderRadius: '14% / 6.6%', boxShadow: '0 0 0 3px #050506' }}>
              <img src="/images/alphavector/av-mobile.webp" alt="" loading="lazy" className="ui-shot absolute inset-0 w-full h-full object-cover" style={{ filter: 'none' }} />
              <div className="absolute left-1/2 -translate-x-1/2" style={{ top: '2.2%', width: '30%', height: 0, paddingBottom: '8.6%', background: '#000', borderRadius: 999 }} />
              <div className="absolute inset-0" style={{ background: glare }} />
            </div>
            <span className="absolute" style={{ left: '-1.4%', top: '17%', width: '1.4%', height: '5%', background: '#5d6066', borderRadius: 2 }} />
            <span className="absolute" style={{ left: '-1.4%', top: '26%', width: '1.4%', height: '9%', background: '#5d6066', borderRadius: 2 }} />
            <span className="absolute" style={{ right: '-1.4%', top: '30%', width: '1.4%', height: '14%', background: '#5d6066', borderRadius: 2 }} />
          </div>
        </div>
      </div>
    </div>
  )
}
