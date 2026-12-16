import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="band" style={{ paddingTop: 180, minHeight: '70vh' }}>
      <div className="in">
        <p className="kick">404</p>
        <h1 style={{ fontSize: 'clamp(40px,6vw,72px)', marginBottom: 20 }}>Page introuvable · Page not found</h1>
        <Link className="btn" href="/">Misebosebo</Link>
      </div>
    </section>
  )
}
