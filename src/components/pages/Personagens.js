// src/components/pages/Personagens.js
import { useState, useEffect } from 'react';
import styles from '../css/Personagens.module.css';

// Substitua pelos seus caminhos reais de imagem
import soraImg from '../../assets/characters/sora.png';
import rikuImg from '../../assets/characters/riku.png';
import kairiImg from '../../assets/characters/kairi.png';
import donaldImg from '../../assets/characters/donald.png';
import goofyImg from '../../assets/characters/goofy.png';
import maleficentImg from '../../assets/characters/maleficent.png';

const personagens = [
  {
    nome: "Sora",
    img: soraImg,
    cor: "#FFCC00",
    descricao: "Portador da Keyblade e herói do destino. Com coragem inabalável e um coração puro, Sora atravessa mundos para salvar seus amigos e proteger o equilíbrio entre luz e escuridão.",
    papel: "Protagonista"
  },
  {
    nome: "Riku",
    img: rikuImg,
    cor: "#87CEFA",
    descricao: "Amigo de infância de Sora e Kairi. Riku enfrenta a escuridão em busca de poder, mas seu coração sempre busca a redenção. Um verdadeiro cavaleiro da Keyblade.",
    papel: "Herói Sombrio"
  },
  {
    nome: "Kairi",
    img: kairiImg,
    cor: "#FF6B9C",
    descricao: "Princesa do Coração e luz que guia Sora. Mesmo sem uma Keyblade, seu coração é uma das forças mais poderosas contra a escuridão.",
    papel: "Princesa do Coração"
  },
  {
    nome: "Donald",
    img: donaldImg,
    cor: "#4ECDC4",
    descricao: "Mago real de Patusco e fiel companheiro de Sora. Apesar do temperamento explosivo, seu coração é leal e sua magia, essencial.",
    papel: "Mago"
  },
  {
    nome: "Pateta",
    img: goofyImg,
    cor: "#FFD166",
    descricao: "Capitão da Guarda Real de Patusco. Gentil, corajoso e sempre disposto a proteger seus amigos com escudo e sorriso.",
    papel: "Guerreiro"
  },
  {
    nome: "Malévola",
    img: maleficentImg,
    cor: "#8B008B",
    descricao: "Feiticeira das trevas que busca controlar os Heartless e dominar os mundos. Uma das primeiras grandes vilãs enfrentadas por Sora.",
    papel: "Vilã"
  }
];

export default function Personagens() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={`${styles.title} ${loaded ? styles.titleLoaded : ''}`}>
        Personagens
      </h1>
      <p className={`${styles.subtitle} ${loaded ? styles.fadeIn : ''}`}>
        Heróis, vilões e aliados em uma jornada pelo Coração.
      </p>
      
      <div className={styles.grid}>
        {personagens.map((p, index) => (
          <div
            key={index}
            className={`${styles.card} ${loaded ? styles.cardLoaded : ''}`}
            style={{ '--cor-tema': p.cor, '--delay': `${index * 0.15}s` }}
          >
            <div className={styles.imageWrapper}>
              <img src={p.img} alt={p.nome} className={styles.personagemImg} />
            </div>
            <div className={styles.info}>
              <h2 className={styles.nome}>{p.nome}</h2>
              <span className={styles.papel}>{p.papel}</span>
              <p className={styles.descricao}>{p.descricao}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}