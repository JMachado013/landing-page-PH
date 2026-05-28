import logo from '../assets/logo-vertice.png'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container navbar-centered">
        <a href="#inicio" className="navbar-logo">
          <img
            src={logo}
            alt="Vértice Company"
            className="logo-full"
          />
        </a>
      </div>
    </header>
  )
}

export default Navbar