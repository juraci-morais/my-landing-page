import Header from "../components/Header"
import HeroSection from "../components/HeroSection"
import Benefits from "../components/Benefits"
import Testimonials from "../components/Testimonials"
import Offers from "../components/Offers"
import LeadForm from "../components/LeadForm"
import ContactSection from "../components/ContactSection"
import Footer from "../components/Footer"
import WhatsappButton from "../components/WhatsappButton"
import Rating from "../components/Rating"
import Guarantee from "../components/Guarantee"
import Countdown from "../components/Countdown"

function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <Rating />
      <Benefits />
      <Testimonials />
      <Countdown />
      <Offers />
      <Guarantee />
      <LeadForm />
      <ContactSection />
      <Footer />
      <WhatsappButton />
    </>
  )
}


export default Home