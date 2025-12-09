// src/components/pages/Inscrever.js
import { useState, useEffect } from 'react';
import styles from '../css/Inscrever.module.css';
import FormularioInscricao from '../common/FormularioInscricao';

export default function Inscrever() {
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setCarregado(true), 200);
    return () => clearTimeout(timer);
  }, []);

  // Função opcional (ex: log no console)
  const handleInscricao = (dados) => {
    console.log('Nova inscrição:', dados);
    // Aqui você poderia adicionar analytics, etc.
  };

  return (
    <div className={styles.container}>
      <h1 className={`${styles.title} ${carregado ? styles.titleLoaded : ''}`}>
        Junte-se à Jornada
      </h1>
      
      <div className={`${styles.formWrapper} ${carregado ? styles.fadeIn : ''}`}>
        <FormularioInscricao
          titulo="Receba Novidades do Reino"
          botaoTexto="Invocar Coração"
          onInscricao={handleInscricao}
        />
      </div>
    </div>
  );
}