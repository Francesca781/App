import type { Developer } from "../Types/developer";
import './DevAvatar.css';

export default function DevAvatarList({ devs, devA, devB, onSelectDev}: {devs: Developer[], devA: Developer | null, devB: Developer | null, onSelectDev: (dev: Developer) => void}) {
  return (
    // contenitore principale di tutte le card di ogni sviluppatore
    <div className="avatar-list">
      {devs.map((dev) => {
        let selectedA: boolean 
        let selectedB: boolean

        // verifico se il developer corrente è quello selezionato dal bottone Seleziona DEV A
        if (devA !== null && devA.id == dev.id) {
          selectedA = true
        }
        else {
          selectedA = false // mi faccio restituire false se è null
        }

        // verifico se il developer corrente è quello selezionato dal bottone Seleziona DEV B
        if (devB !== null && devB.id == dev.id) {
          selectedB = true
        }
        else {
          selectedB = false // mi faccio restituire false se è null
        }

        // struttura della card dell'utente selezionato
        return (
          <div key={dev.id} className={`avatar-card ${selectedA ? 'selected-a' : selectedB ? 'selected-b' : ''}`}
            onClick={() => onSelectDev(dev)}>
            {/* Se è Dev A, mostra il pallino A */}
            {selectedA && <div className="badge badge-a">A</div>}

            {/* Se è Dev B, mostra il pallino B */}
            {selectedB && <div className="badge badge-b">B</div>}

            <div className="img">
              <img src={dev.imageUrl} alt={`${dev.firstname} ${dev.lastname}`} />
            </div>
            <p className="fn">{dev.firstname} {dev.lastname}</p>
          </div>
        );
      })}
    </div>
  );
}