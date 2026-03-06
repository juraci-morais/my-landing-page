function ContactSection() {
  return (
    <section id="contato" style={{
      padding:"50px",
      textAlign:"center",
      background:"#f4f4ff"
    }}>
      <h2>Fale conosco</h2>

      <p>WhatsApp: (41) 99529-6656</p>

      <a
        href="https://wa.me/5541995296656"
        target="_blank"
      >
        <button style={{
          marginTop:"15px",
          padding:"12px 25px",
          background:"#25D366",
          color:"white",
          border:"none",
          borderRadius:"6px"
        }}>
          Falar no WhatsApp
        </button>
      </a>

    </section>
  )
}

export default ContactSection