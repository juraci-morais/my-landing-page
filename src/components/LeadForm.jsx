function LeadForm() {
  return (
    <section id="formulario" style={{
      padding:"60px 20px",
      textAlign:"center"
    }}>

      <h2>Verifique se a fibra está disponível no seu endereço</h2>

      <div style={{
        maxWidth:"400px",
        margin:"30px auto",
        display:"flex",
        flexDirection:"column",
        gap:"10px"
      }}>

        <input placeholder="Seu nome" style={{padding:"10px"}} />
        <input placeholder="WhatsApp" style={{padding:"10px"}} />
        <input placeholder="Endereço e número" style={{padding:"10px"}} />

        <button style={{
          padding:"12px",
          background:"#22c55e",
          color:"white",
          border:"none",
          borderRadius:"6px",
          fontSize:"16px"
        }}>
          Consultar disponibilidade
        </button>

      </div>

    </section>
  )
}

export default LeadForm