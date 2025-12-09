// src/components/common/FormularioInscricao.js
import { useState } from 'react';
import styles from '../css/FormularioInscricao.module.css';

export default function FormularioInscricao({
  titulo = "Receba Novidades",
  botaoTexto = "Inscrever-se",
  onInscricao = null // Função opcional chamada ao inscrever
}) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [inscritos, setInscritos] = useState([]);
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome.trim() || !email.trim()) {
      setMensagem('Por favor, preencha todos os campos.');
      setTimeout(() => setMensagem(''), 3000);
      return;
    }

    const novoInscrito = {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      data: new Date().toLocaleString('pt-BR')
    };

    const novaLista = [...inscritos, novoInscrito];
    setInscritos(novaLista);
    setNome('');
    setEmail('');
    setMensagem('Inscrição realizada com sucesso! 🗝️');

    // Chama função externa se fornecida
    if (onInscricao) onInscricao(novoInscrito);

    setTimeout(() => setMensagem(''), 3000);
  };

  const baixarTXT = () => {
    if (inscritos.length === 0) {
      alert('Nenhum inscrito para salvar.');
      return;
    }

    let conteudo = `${titulo.toUpperCase()}\n`;
    conteudo += '='.repeat(conteudo.length) + '\n\n';

    inscritos.forEach((insc, i) => {
      conteudo += `${i + 1}. Nome: ${insc.nome}\n`;
      conteudo += `   Email: ${insc.email}\n`;
      conteudo += `   Data: ${insc.data}\n\n`;
    });

    const blob = new Blob([conteudo], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inscricoes_kh.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.titulo}>{titulo}</h2>

      {mensagem && (
        <div className={styles.feedback}>
          {mensagem}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="nome">Nome</label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome"
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            required
          />
        </div>

        <button type="submit" className={styles.botao}>
          {botaoTexto}
        </button>
      </form>

      {inscritos.length > 0 && (
        <div className={styles.acoes}>
          <p>Inscrições nesta sessão: <strong>{inscritos.length}</strong></p>
          <button onClick={baixarTXT} className={styles.botaoDownload}>
            Baixar .txt
          </button>
        </div>
      )}
    </div>
  );
}