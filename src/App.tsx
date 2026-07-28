import { useState } from 'react'
import './App.css'
import type { Developer } from './Types/developer'
import { developers } from './Data/developers'
import DevAvatarList from './Components/DevAvatar'

function App() {
  const [activeDev, setActiveDev] = useState<'A' | 'B'>('A')
  const [devA, setDevA] = useState<Developer | null>(null)
  const [devB, setDevB] = useState<Developer | null>(null)

  //set dei bottoni su DEVA o DEVB
  const developerSelector = (dev: Developer) => {
    if (activeDev === 'A') {
      setDevA(dev);
    }
    else {
      setDevB(dev);
    }
  };

  // funzione per calcolare il punteggio complessivo di ogni developer
  const overall = (dev: Developer) => {
    return (
      ((dev.frontEndScore + dev.backEndScore) / 2)
    )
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
          <button onClick={() => setActiveDev('A')} className='btn A'>
            Seleziona Dev A
          </button>

          <button onClick={() => setActiveDev('B')} className='btn B'>
            Seleziona Dev B
          </button>
      </div>

      {/* DEVELOPER OVERVIEW */}
      <div className='overview'>
        <DevAvatarList onSelectDev={developerSelector} />
      </div>
    </>
  )
}

export default App
