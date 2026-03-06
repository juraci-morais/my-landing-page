function Offers() {
  return (
    <section style={{
      padding:"70px 20px",
      textAlign:"center"
    }}>

      <h2>Oferta Especial Hoje</h2>

      <h1 style={{
        color:"#4f46e5",
        fontSize:"40px",
        margin:"20px 0"
      }}>
        R$ 89,90
      </h1>

      <p>Frete grátis para todo Brasil</p>

      <a href="https://wa.me/5541995296656" target="_blank">
        <button style={{
          marginTop:"20px",
          padding:"15px 35px",
          fontSize:"18px",
          background:"#22c55e",
          color:"white",
          border:"none",
          borderRadius:"8px",
          cursor:"pointer"
        }}>
          Comprar pelo WhatsApp
        </button>
      </a>

    </section>
  )
}

export default Offers