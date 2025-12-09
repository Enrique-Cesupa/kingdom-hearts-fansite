// src/components/pages/Mundos.js
import { useState, useEffect } from 'react';
import styles from '../css/Mundos.module.css';

// Importe as imagens dos mundos
import destinyImg from '../../assets/worlds/destiny_islands.png';
import traverseImg from '../../assets/worlds/traverse_town.png';
import hollowImg from '../../assets/worlds/hollow_bastion.png';
import olympusImg from '../../assets/worlds/olympus_coliseum.png';
import agrabahImg from '../../assets/worlds/agrabah.png';
import halloweenImg from '../../assets/worlds/halloween_town.png';
import twilightImg from '../../assets/worlds/twilight_town.png';
import neverWasImg from '../../assets/worlds/world_that_never_was.png';

const mundos = [
  {
    nome: "Destiny Islands",
    img: destinyImg,
    cor: "#4ECDC4",
    descricao: "Ilha paradisíaca onde Sora, Riku e Kairi cresceram. Um lugar de paz, amizade e inocência — até que a escuridão chegou.",
    jogo: "KH, KH2, KH3"
  },
  {
    nome: "Traverse Town",
    img: traverseImg,
    cor: "#FF6B9C",
    descricao: "Cidade-refúgio para quem perdeu seu mundo. Foi aqui que Sora encontrou Donald e Goofy, iniciando sua jornada.",
    jogo: "KH"
  },
  {
    nome: "Hollow Bastion",
    img: hollowImg,
    cor: "#8B008B",
    descricao: "Fortaleza sombria anteriormente conhecida como Radiant Garden. Lar de Leon, Aerith e Yuffie, e palco de batalhas épicas contra a escuridão.",
    jogo: "KH, KH2"
  },
  {
    nome: "Olympus Coliseum",
    img: olympusImg,
    cor: "#FFD166",
    descricao: "Arena inspirada na mitologia grega, onde Hércules treina. Sora prova seu valor em torneios contra monstros e deuses.",
    jogo: "KH, KH2, KH3"
  },
  {
    nome: "Agrabah",
    img: agrabahImg,
    cor: "#D4A017",
    descricao: "Deserto mágico baseado em Aladdin. Lar de Aladdin, Jasmine e do gênio, ameaçado por Jafar e os Heartless.",
    jogo: "KH, KH2"
  },
  {
    nome: "Halloween Town",
    img: halloweenImg,
    cor: "#8B0000",
    descricao: "Mundo gótico governado por Jack Skellington. Uma mistura de terror e encantamento, perfeita para o espírito do Halloween.",
    jogo: "KH"
  },
  {
    nome: "Twilight Town",
    img: twilightImg,
    cor: "#FF8C00",
    descricao: "Cidade banhada por um crepúsculo eterno. Local onde Roxas viveu sua vida como membro da Organization XIII.",
    jogo: "KH2, KH3"
  },
  {
    nome: "The World That Never Was",
    img: neverWasImg,
    cor: "#00008B",
    descricao: "Fortaleza espectral criada a partir do coração de Radiant Garden. Base da Organization XIII e símbolo da luta contra a escuridão.",
    jogo: "KH2"
  }
];

export default function Mundos() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={`${styles.title} ${loaded ? styles.titleLoaded : ''}`}>
        Mundos
      </h1>
      <p className={`${styles.subtitle} ${loaded ? styles.fadeIn : ''}`}>
        Cada mundo é um coração. Cada coração, uma história.
      </p>

      <div className={styles.grid}>
        {mundos.map((mundo, index) => (
          <div
            key={mundo.nome}
            className={`${styles.card} ${loaded ? styles.cardLoaded : ''}`}
            style={{ '--cor-tema': mundo.cor, '--delay': `${index * 0.15}s` }}
          >
            <div className={styles.imageWrapper}>
              <img src={mundo.img} alt={mundo.nome} className={styles.mundoImg} />
            </div>
            <div className={styles.info}>
              <h2 className={styles.nome}>{mundo.nome}</h2>
              <span className={styles.jogo}>{mundo.jogo}</span>
              <p className={styles.descricao}>{mundo.descricao}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}