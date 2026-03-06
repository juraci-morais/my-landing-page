function HeroSection() {
  return (
    <section id="inicio" style={{
      padding:"80px 20px",
      background:"#f4f4ff"
    }}>

      <div style={{
maxWidth:"1100px",
margin:"auto",
display:"flex",
flexWrap:"wrap",
alignItems:"center",
justifyContent:"center",
gap:"40px",
padding:"20px"
}}>

        <div style={{maxWidth:"500px"}}>
          <h1 style={{fontSize:"40px"}}>
            Fone Bluetooth TWS Som Hi-Fi
          </h1>

          <p style={{fontSize:"18px", marginTop:"10px"}}>
            Ouça músicas com qualidade premium, sem fios e com bateria de longa duração.
          </p>

          <a href="#formulario">
            <button style={{
              marginTop:"20px",
              padding:"14px 30px",
              background:"#4f46e5",
              color:"white",
              border:"none",
              borderRadius:"8px",
              fontSize:"18px",
              cursor:"pointer"
            }}>
              Comprar agora
            </button>
          </a>

        </div>

        <div>
          <img
            src="https://i.imgur.com/2Df0F0p.png"
            alt="Fone Bluetooth"
            style={{width:"300px"}}
          />
        </div>

      </div>

    </section>
  )
}

export default HeroSection