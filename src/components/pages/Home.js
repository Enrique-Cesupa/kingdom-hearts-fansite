// src/components/pages/Home.js
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from '../css/Home.module.css';

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      {/* Hero Banner */}
      <div className={styles.hero}>
        <h1 className={`${styles.title} ${loaded ? styles.titleLoaded : ''}`}>
          KINGDOM HEARTS
        </h1>
        <p className={`${styles.subtitle} ${loaded ? styles.fadeIn : ''}`}>
          Onde mundos se unem, corações se encontram.
        </p>
        <div className={`${styles.divider} ${loaded ? styles.fadeIn : ''}`}></div>
      </div>

      {/* Descrição do Universo */}
      <section className={styles.universeSection}>
        <h2 className={`${styles.sectionTitle} ${loaded ? styles.fadeIn : ''}`}>
          Sobre o Universo
        </h2>
        <div className={styles.contentGrid}>
          <div className={styles.text}>
            <p className={`${styles.textPara} ${loaded ? styles.fadeIn : ''}`} style={{ '--delay': '0.8s' }}>
              <strong>Kingdom Hearts</strong> é uma saga épica que funde os universos da <strong>Square Enix</strong> e da <strong>Disney</strong> em uma jornada única de luz, escuridão e amizade.
            </p>
            <p className={`${styles.textPara} ${loaded ? styles.fadeIn : ''}`} style={{ '--delay': '1.0s' }}>
              Tudo gira em torno do <em>Coração</em> — a essência de todos os seres vivos. Quando corações são corrompidos pela escuridão, nascem os <strong>Heartless</strong>, criaturas que ameaçam destruir mundos inteiros.
            </p>
            <p className={`${styles.textPara} ${loaded ? styles.fadeIn : ''}`} style={{ '--delay': '1.2s' }}>
              O jovem <strong>Sora</strong>, portador da lendária <strong>Keyblade</strong>, embarca em uma aventura para salvar seus amigos, restaurar os mundos despedaçados e proteger o <em>Kingdom Hearts</em> — o coração de todos os mundos.
            </p>
            <p className={`${styles.textPara} ${loaded ? styles.fadeIn : ''}`} style={{ '--delay': '1.4s' }}>
              Ao lado de aliados como <strong>Donald</strong>, <strong>Goofy</strong>, <strong>Riku</strong> e <strong>Kairi</strong>, Sora enfrenta vilões icônicos, explora mundos baseados em clássicos da Disney e descobre verdades profundas sobre identidade, sacrifício e conexão.
            </p>
          </div>
          <div className={`${styles.quoteBox} ${loaded ? styles.fadeIn : ''}`} style={{ '--delay': '1.6s' }}>
            <p className={styles.quote}>
              “Nossos destinos estão entrelaçados. Nossos corações são um só.”
            </p>
            <p className={styles.quoteAuthor}>— Sora, Kingdom Hearts</p>
          </div>
        </div>
      </section>

      {/* Cards de Destaque */}
      <section className={styles.featuresSection}>
        <h2 className={`${styles.sectionTitle} ${loaded ? styles.fadeIn : ''}`} style={{ '--delay': '1.8s' }}>
          Explore o Universo
        </h2>
        <div className={styles.featureCards}>
          <Link to="/keyblades" className={styles.cardLink}>
            <div className={`${styles.card} ${styles.animatedCard}`}>
              <div className={styles.iconWrapper}>
                <div className={`${styles.animatedIcon} ${styles.keybladeIcon}`}>⚔️</div>
              </div>
              <h3>Keyblades</h3>
              <p>Armas místicas que selam corações e abrem portais entre mundos.</p>
            </div>
          </Link>

          <Link to="/mundos" className={styles.cardLink}>
            <div className={`${styles.card} ${styles.animatedCard}`}>
              <div className={styles.iconWrapper}>
                <div className={`${styles.animatedIcon} ${styles.worldIcon}`}>🌍</div>
              </div>
              <h3>Mundos</h3>
              <p>De Traverse Town a The World That Never Was, cada mundo tem sua história.</p>
            </div>
          </Link>

          <Link to="/personagens" className={styles.cardLink}>
            <div className={`${styles.card} ${styles.animatedCard}`}>
              <div className={styles.iconWrapper}>
                <div className={`${styles.animatedIcon} ${styles.heartIcon}`}>❤️</div>
              </div>
              <h3>Corações</h3>
              <p>A luz e a escuridão dentro de cada um de nós moldam o destino.</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}