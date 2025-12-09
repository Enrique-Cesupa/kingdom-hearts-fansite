// src/components/pages/Keyblades.js
import { useState, useEffect } from 'react';
import styles from '../css/Keyblades.module.css';

// Importe as imagens
import KingdomKey from '../../assets/keyblades/kingdom_key.png';
import Oathkeeper from '../../assets/keyblades/oathkeeper.png';
import WayToTheDawn from '../../assets/keyblades/way_to_the_dawn.png';
import Oblivion from '../../assets/keyblades/oblivion.png';
import Fenrir from '../../assets/keyblades/fenrir.png';
import TwoBecomeOne from '../../assets/keyblades/two_become_one.png';

const keyblades = [
  {
    nome: "Kingdom Key",
    img: KingdomKey,
    cor: "#FFCC00",
    dono: "Sora",
    descricao: "A Keyblade original de Sora. Simples, mas poderosa, representa a luz pura e a conexão com seus amigos.",
    origem: "Destiny Islands"
  },
  {
    nome: "Oathkeeper",
    img: Oathkeeper,
    cor: "#4ECDC4",
    dono: "Sora",
    descricao: "Símbolo da promessa entre Sora, Riku e Kairi. Seu poder cresce com os laços do coração.",
    origem: "Presente de Kairi"
  },
  {
    nome: "Way to the Dawn",
    img: WayToTheDawn,
    cor: "#87CEFA",
    dono: "Riku",
    descricao: "Forjada na escuridão e redimida pela luz. Representa a jornada de Riku rumo à redenção.",
    origem: "Hollow Bastion"
  },
  {
    nome: "Oblivion",
    img: Oblivion,
    cor: "#8B008B",
    dono: "Riku (KH2), Roxas",
    descricao: "Keyblade sombria usada por membros da Organization XIII. Invoca o poder da escuridão controlada.",
    origem: "Organization XIII"
  },
  {
    nome: "Fenrir",
    img: Fenrir,
    cor: "#A9A9A9",
    dono: "Roxas",
    descricao: "Keyblade feroz com garras afiadas. Simboliza a natureza selvagem e determinada de Roxas.",
    origem: "The World That Never Was"
  },
  {
    nome: "Two Become One",
    img: TwoBecomeOne,
    cor: "#D42426",
    dono: "Riku, Sora (modo anti-forma)",
    descricao: "Keyblade dual que simboliza a união entre luz e escuridão. Usada quando Sora e Riku se fundem.",
    origem: "Liga dos Corações"
  }
];

export default function Keyblades() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={`${styles.title} ${loaded ? styles.titleLoaded : ''}`}>
        Keyblades Lendárias
      </h1>
      <p className={`${styles.subtitle} ${loaded ? styles.fadeIn : ''}`}>
        Armas forjadas no coração. Cada uma conta uma história.
      </p>

      <div className={styles.grid}>
        {keyblades.map((k, index) => (
          <div
            key={k.nome}
            className={`${styles.card} ${loaded ? styles.cardLoaded : ''}`}
            style={{ '--cor-tema': k.cor, '--delay': `${index * 0.15}s` }}
          >
            <div className={styles.imageWrapper}>
              <img src={k.img} alt={k.nome} className={styles.keybladeImg} />
            </div>
            <div className={styles.info}>
              <h2 className={styles.nome}>{k.nome}</h2>
              <div className={styles.detalhes}>
                <span className={styles.dono}><strong>Dono:</strong> {k.dono}</span>
                <span className={styles.origem}><strong>Origem:</strong> {k.origem}</span>
              </div>
              <p className={styles.descricao}>{k.descricao}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}