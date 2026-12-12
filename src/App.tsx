import Header from './components/Header'
import Hero from './components/Hero'
import Mandala from './components/Mandala'
import QuemSou from './components/QuemSou'
import Jogos from './components/Jogos'
import ComoFunciona from './components/ComoFunciona'
import Agendamento from './components/Agendamento'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mandala />
        <QuemSou />
        <Jogos />
        <ComoFunciona />
        <Agendamento />
      </main>
      <Footer />
    </>
  )
}
