import Hero from '../components/home/Hero.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import PricingCalculator from '../components/home/PricingCalculator.jsx'
import PvzList from '../components/home/PvzList.jsx'
import SecurityBlock from '../components/home/SecurityBlock.jsx'
import ContactsBlock from '../components/home/ContactsBlock.jsx'
import Faq from '../components/home/Faq.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <PricingCalculator />
      <PvzList />
      <SecurityBlock />
      <ContactsBlock />
      <Faq />
    </>
  )
}
