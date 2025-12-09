// src/components/layout/Navbar.js
import styles from '../css/Navbar.module.css';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>KINGDOM HEARTS</div>
      <ul className={styles.navList}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/personagens">Personagens</Link></li>
        <li><Link to="/mundos">Mundos</Link></li>
        <li><Link to="/keyblades">Keyblades</Link></li>
        <li><Link to="/inscrever">Inscreva-se</Link></li>
      </ul>
    </nav>
  );
}