import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.homeWrapper}> 
      
      <header className={styles.hero}>
        <h1>"A arte que pulsa no coração de Valinhos"</h1>      
        <h3>
          Bem-vindo ao Centro Cultural Vicente Musselli. Aqui, transformamos movimento em dança, 
          som em música e criatividade em expressão. Há décadas, somos o ponto de encontro de 
          talentos e o berço da formação artística gratuita em nossa cidade. 
          Venha descobrir o seu ritmo nas nossas salas de Ballet, Jazz, Hip Hop e muito mais.
        </h3>
      </header>

      <div className={styles.container}>

        <section className={styles.ServicoPage}> 
            <h3><strong>Ballet Clássico</strong></h3>
            <p><strong>Professora:</strong> Alessandra Pozzuto</p>
            <p><strong>Dias:</strong> Segundas e Quartas-feiras</p>
            <p><strong>Horário:</strong> 16h às 17h30</p>
            <p><strong>Carga Horária:</strong> 3 horas semanais</p>
            <p><strong>Vagas:</strong> 10</p>
        </section>

        <section className={styles.ServicoPage}> 
            <h3><strong>Jazz</strong></h3>
            <p><strong>Professor:</strong> Danilo Coelho</p>
            <p><strong>Dias:</strong> Terças e Quintas-feiras</p>
            <p><strong>Horário:</strong> 17h às 18h30</p>
            <p><strong>Carga Horária:</strong> 3 horas semanais</p>
            <p><strong>Vagas:</strong> 15</p>
        </section>

        <section className={styles.ServicoPage}> 
            <h3><strong>Hip Hop</strong></h3>
            <p><strong>Professora:</strong> Alauriê Porfírio</p>
            <p><strong>Dias:</strong> Segundas e Terças-feiras</p>
            <p><strong>Horário:</strong> 20h às 21h</p>
            <p><strong>Carga Horária:</strong> 2 horas semanais</p>
            <p><strong>Vagas:</strong> 15</p>
        </section>

        <section className={styles.ServicoPage}> 
            <h3><strong>CORPO DE BAILE</strong></h3>
            <small><strong>(Grupo de competição)</strong></small>
            <p><strong>Professores:</strong> Danilo Coelho e Alessandra Pozzuto</p>
            <p><strong>Dias:</strong>Segundas, Terças, Quartas e Quintas-feiras</p>
            <p><strong>Horário:</strong> 20h às 22h</p>
            <p><strong>Carga Horária:</strong> 8 horas semanais</p>
            <p><strong>Vagas:</strong> 5</p>
        </section>
      </div>

    </div>
  );
}

export default Home;
