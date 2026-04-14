import React from 'react';
import './Formulario.module.css';

const CadastroAula = () => {
  return (
    <div className="tudo">
      <div className="formulario">
        <form>
          <h1> 🩰 Cadastro Aula </h1>
          <p>Cadastre-se para fazer parte desse curso que irá mudar sua vida!</p>

          <label htmlFor="nome">Nome:</label>
          <input type="text" id="nome" name="nome" placeholder="Digite seu nome" required />

          <label htmlFor="email">E-mail:</label>
          <input type="email" id="email" name="email" placeholder="Exemplo@email.com" required />

          <label htmlFor="senha">Senha:</label>
          <input type="password" id="senha" name="senha" placeholder="Crie uma senha" required />

          <label htmlFor="data">Data de Nascimento:</label>
          <input type="date" id="data" name="data" required />

          <label htmlFor="curso">Curso desejado:</label>
          <select id="curso" name="curso" required>
            <option value="">Selecione...</option>
            <option value="ballet">Ballet Clássico</option>
            <option value="jazz">Jazz</option>
            <option value="contemporâneo">Contemporâneo</option>
            <option value="hip hop">Hip Hop</option>
            <option value="sapateado">Sapateado</option>
            <option value="dança de salão">Dança de Salão</option>
            <option value="teatro">Teatro</option>
          </select>

          <p><label>Deseja receber notificações?</label></p>
          <label htmlFor="sim">Sim</label>
          <input type="radio" id="sim" name="notificacoes" value="sim" required />
          <label htmlFor="nao">Não</label>
          <input type="radio" id="nao" name="notificacoes" value="nao" />

          <p><label htmlFor="comentarios">Comentários:</label></p>
          <textarea id="comentarios" name="comentarios" placeholder="Deixe sua opinião..."></textarea>

          <button type="submit">Cadastrar-se 🩰</button>
        </form>
      </div>
    </div>
  );
};

export default CadastroAula;
