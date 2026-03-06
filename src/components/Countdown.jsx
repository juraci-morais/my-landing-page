import { useState, useEffect } from "react"

function Countdown() {

  const [time, setTime] = useState(600)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => prev > 0 ? prev - 1 : 0)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const minutes = Math.floor(time / 60)
  const seconds = time % 60

  return (
    <section style={{
      padding:"40px",
      textAlign:"center",
      background:"#fee2e2"
    }}>

      <h2>Promoção termina em:</h2>

      <h1 style={{fontSize:"40px", color:"#dc2626"}}>
        {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
      </h1>

    </section>
  )
}

export default Countdown