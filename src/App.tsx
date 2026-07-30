import { useState } from 'react'
import './App.css'
import type { Developer } from './Types/developer'
import { developers } from './Data/developers'
import DevAvatarList from './Components/DevAvatar'
import CreateCard from './Components/DevCard'
import Summary from './Components/Summary'

function App() {
  const [activeDev, setActiveDev] = useState<'A' | 'B' | ''>('A')
  const [devA, setDevA] = useState<Developer | null>(null)
  const [devB, setDevB] = useState<Developer | null>(null)

  //set dei bottoni su devA o devB, quando finisce su devB, ritorna a 0
  const developerSelector = (dev: Developer) => {
    if (activeDev === 'A') {
      setDevA(dev);
      setActiveDev('B');
    } else {
      setDevB(dev);
      setActiveDev('')
    }
  };

  return (
    <>
      {/* HEADER */}
      <div className='header'>
        <h1 className='blue'>DEV<span className='pink'>WARS</span></h1>
        <div className='subtitle'>Seleziona due sviluppatori, confronta le loro competenze e scopri quale scegliere per il tuo progetto.</div>
      </div>

      {/* BOTTONI SELEZIONE SVILUPPATORI */}
      <div className='btns'>
        <button onClick={() => setActiveDev('A')} className={`btn A ${activeDev === 'A' ? 'active' : ''}`}>
          Seleziona Dev A
        </button>

        <button onClick={() => setActiveDev('B')} className={`btn B ${activeDev === 'B' ? 'active' : ''}`}>
          Seleziona Dev B
        </button>
      </div>

      {/* DEVELOPER OVERVIEW */}
      <div className='overview'>
        <DevAvatarList devs = {developers} devA = {devA} devB = {devB} onSelectDev={developerSelector} />
      </div>

      {/* CARDS DEI DEVELOPER SELEZIONATI */}
      <div className='developerRing'>
        <CreateCard devA = {devA} devB = {devB}/>
      </div>

      {/* SUMMARY DEI PUNTEGGI */}
      <div className='summary'>
          <h3 className='summary-title'>Chi dovresti scegliere?</h3>
          <Summary devA = {devA} devB = {devB}/>
      </div>
    </>
  )
}

export default App
