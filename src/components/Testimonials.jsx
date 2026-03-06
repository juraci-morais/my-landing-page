function Testimonials() {
  return (
    <section style={{
      padding: "60px 20px",
      background: "#f4f4ff",
      textAlign: "center"
    }}>

      <h2>O que nossos clientes dizem</h2>

      <div style={{
        display:"flex",
        justifyContent:"center",
        flexWrap:"wrap",
        gap:"30px",
        marginTop:"40px"
      }}>

        <div style={{maxWidth:"250px"}}>
          ⭐⭐⭐⭐⭐
          <p>"Som muito bom e chegou rápido!"</p>
          <strong>Marcos</strong>
        </div>

        <div style={{maxWidth:"250px"}}>
          ⭐⭐⭐⭐⭐
          <p>"Bateria dura bastante, gostei muito."</p>
          <strong>Ana</strong>
        </div>

        <div style={{maxWidth:"250px"}}>
          ⭐⭐⭐⭐⭐
          <p>"Melhor custo benefício que encontrei."</p>
          <strong>João</strong>
        </div>

      </div>

    </section>
  )
}

export default Testimonials