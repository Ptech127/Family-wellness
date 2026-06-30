import '../App.css'

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h1>Family Wellness</h1>
        <p>MASSAGE THERAPY</p>
      </div>
      <nav className="nav">
        <a href="#" className="active">HOME</a>
        <a href="#">ABOUT</a>
        <a href="#">SERVICES</a>
        <a href="#">FAQ</a>
        <a href="#">CONTACT</a>
      </nav>
    </header>
  )
}

