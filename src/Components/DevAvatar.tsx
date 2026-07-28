import type { Developer } from "../Types/developer";
import { developers } from "../Data/developers";
import './DevAvatar.css'

export default function DevAvatarList({ onSelectDev }: { onSelectDev: (dev: Developer) => void }) {
  return (
    <div className="avatar-list">
      {developers.map((dev) => (
        <div key={dev.id} className="avatar-card"onClick={() => onSelectDev(dev)}>
          {/* Mostriamo l'immagine prendendo avatarUrl dall'oggetto dev */}
          <img src={dev.avatarURL} alt={dev.fullname} className="img"/>
          {/* Mostriamo il nome prendendo fullName dall'oggetto dev */}
          <p className="fn">{dev.fullname}</p>
        </div>
      ))}
    </div>
  );
}