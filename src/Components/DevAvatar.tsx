import type { Developer } from "../Types/developer";
import './DevAvatar.css';

export default function DevAvatarList({ devs, devA, devB, onSelectDev}: {devs: Developer[], devA: Developer | null, devB: Developer | null, onSelectDev: (dev: Developer) => void}) {
  return (
    <div className="avatar-list">
      {devs.map((dev) => {
        const selectedA = devA?.id === dev.id;
        const selectedB = devB?.id === dev.id;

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