function Header() {
  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      background: "#4f46e5",
      color: "white",
      position: "sticky",
      top: 0
    }}>
      <h2 style={{fontSize:"22px"}}>FibraMax</h2>

      <nav>
        <a href="#inicio" style={{margin:"0 15px", color:"white", textDecoration:"none"}}>Início</a>
        <a href="#formulario" style={{margin:"0 15px", color:"white", textDecoration:"none"}}>Consultar</a>
        <a href="#contato" style={{margin:"0 15px", color:"white", textDecoration:"none"}}>Contato</a>
      </nav>
    </header>
  )
}

export default Header