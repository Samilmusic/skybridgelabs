import { Link } from 'react-router-dom'
import { LogoMark } from '../components/Logo'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-night text-ivory grain">
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(40rem 24rem at 70% 40%, rgba(104,29,56,.6), transparent 70%)' }} />
      <svg aria-hidden className="absolute bottom-0 right-0 w-[60rem] max-w-none opacity-30" viewBox="0 0 600 200" fill="none">
        <path d="M0 160 H260" stroke="#F8F4F0" strokeWidth="1.5" />
        <path d="M360 160 H600" stroke="#F8F4F0" strokeWidth="1.5" />
        <path d="M150 40 V180 M450 40 V180" stroke="#D8D3D5" strokeWidth="3" />
        {[1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M150 ${40 + k * 4} L${150 + k * 18} 160 M150 ${40 + k * 4} L${150 - k * 18} 160 M450 ${40 + k * 4} L${450 + k * 18} 160 M450 ${40 + k * 4} L${450 - k * 18} 160`} stroke="#C47B94" strokeWidth=".8" />)}
      </svg>
      <div className="wrap relative">
        <LogoMark className="h-12 w-12" />
        <p className="mt-10 font-mono text-sm text-rose">Error 404</p>
        <h1 className="display-xl mt-3 max-w-3xl">This page doesn’t connect to anything.</h1>
        <p className="lede mt-6 max-w-xl text-ivory/70">The address may be mistyped, or the page may have moved during our site rebuild. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/" className="btn-ivory">Go to the homepage</Link>
          <Link to="/solutions" className="btn-ghost-dark">Browse solutions</Link>
          <Link to="/contact" className="btn-ghost-dark">Contact us</Link>
        </div>
      </div>
    </section>
  )
}
