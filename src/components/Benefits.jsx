function Benefits() {
  return (
    <section style={{
      padding: "60px 20px",
      textAlign: "center",
      background: "#ffffff"
    }}>
      <h2>Por que escolher nosso Fone Bluetooth?</h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "30px",
        marginTop: "40px"
      }}>

        <div style={{maxWidth:"250px"}}>
          <h3>🔊 Som Hi-Fi</h3>
          <p>Qualidade de som potente com graves profundos.</p>
        </div>

        <div style={{maxWidth:"250px"}}>
          <h3>🔋 Bateria Duradoura</h3>
          <p>Até 12 horas de uso com o estojo de carregamento.</p>
        </div>

        <div style={{maxWidth:"250px"}}>
          <h3>📱 Compatível</h3>
          <p>Funciona com Android, iPhone, tablet e notebook.</p>
        </div>

      </div>
    </section>
  )
}

export default Benefits