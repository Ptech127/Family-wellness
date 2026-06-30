import Hero from './Hero'

export default function Body() {
  return (
    <main className="body">
      <img 
        src="https://images.unsplash.com/photo-1521790797524-b2497295b8a0?q=80&w=1200" 
        alt="Two women talking on bench" 
        className="hero-img"
      />
      <Hero />
      <div className="content-text">
        <p>Are you looking for a professional, registered massage therapist? Sample Massage Therapy has 6 registered massage therapists who can provide clinical massage.</p>
        <p>We are committed to your long-term health and well-being. Our team includes independent doctors as a healthy lifestyle, enhance your health and improve your performance through our treatments.</p>
      </div>
    </main>
  )
}
