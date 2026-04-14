import styles from './Servico.module.css';

function Servico() {
    return (
        <div className={`container ${styles.container}`}>

            <section className={`page ${styles.servicoPage}`}> 
                <h1><strong>Ballet Clássico</strong></h1>
                <h3>É a base de toda a dança. No Centro Cultural, o ensino é rigoroso e segue métodos renomados (como o cubano). Foca na postura, equilíbrio, flexibilidade e disciplina. É ideal para quem busca uma formação técnica sólida e elegância nos movimentos, atendendo desde o "Baby Class" até o nível avançado.</h3>
                <p>------------------------------------------------------------------------------------------------------------------------------</p>
                <p><strong>Professora:</strong> Alessandra Pozzuto</p>
                <p><strong>Dias:</strong> Segundas e Quartas-feiras</p>
                <p><strong>Horário:</strong> 16h às 17h30</p>
                <p><strong>Carga Horária:</strong> 3 horas semanais</p>
                <p><strong>Vagas:</strong> 10</p>
            </section>

            <section className={`page ${styles.servicoPage}`}> 
                <h1><strong>Jazz</strong></h1>
                <h3>Uma modalidade vibrante que mistura a técnica do ballet com movimentos mais livres e modernos. O Jazz trabalha muito a explosão muscular, coordenação e expressão facial. As aulas são dinâmicas, com trilhas sonoras atuais e coreografias que exploram saltos, giros e o isolamento de partes do corpo.</h3>
                <p>------------------------------------------------------------------------------------------------------------------------------</p>
                <p><strong>Professor:</strong> Danilo Coelho</p>
                <p><strong>Dias:</strong> Terças e Quintas-feiras</p>
                <p><strong>Horário:</strong> 17h às 18h30</p>
                <p><strong>Carga Horária:</strong> 3 horas semanais</p>
                <p><strong>Vagas:</strong> 15</p>
            </section>

            <section className={`page ${styles.servicoPage}`}> 
                <h1><strong>Hip Hop</strong></h1>
                <h3>Focado no ritmo, na atitude e na cultura de rua. Diferente das modalidades clássicas, o Hip Hop prioriza o "feeling" e a musicalidade, trabalhando movimentos de impacto, groove e isolamentos corporais. É uma aula excelente para quem busca desenvolver agilidade e estilo próprio.</h3>
                <p>------------------------------------------------------------------------------------------------------------------------------</p>
                <p><strong>Professora:</strong> Alauriê Porfírio</p>
                <p><strong>Dias:</strong> Segundas e Terças-feiras</p>
                <p><strong>Horário:</strong> 20h às 21h</p>
                <p><strong>Carga Horária:</strong> 2 horas semanais</p>
                <p><strong>Vagas:</strong> 15</p>
            </section>

            <section className={`page ${styles.servicoPage}`}> 
                <h1><strong>CORPO DE BAILE</strong></h1>
                <h2><strong>(Grupo de competição)</strong></h2>
                <h3>O Corpo de Baile de Valinhos é o grupo de performance avançada da instituição. Ele não é apenas uma turma de aula, mas um grupo representativo da cidade.</h3>
                <ul>
                    <li><strong>Seleção:</strong> Formado pelos alunos que mais se destacam tecnicamente em audições internas.</li>
                    <li><strong>Prêmios:</strong> O grupo é presença constante em festivais importantes (como o de Joinville) e já conquistou diversas premiações em competições nacionais e internacionais.</li>
                    <li><strong>Profissionalismo:</strong> Serve como uma "ponte" para quem deseja seguir carreira profissional, oferecendo aos bailarinos a experiência de ensaios intensivos e apresentações em grandes teatros.</li>
                </ul>
                <p>------------------------------------------------------------------------------------------------------------------------------</p>
                <p><strong>Professores:</strong> Danilo Coelho e Alessandra Pozzuto</p>
                <p><strong>Dias:</strong> Sextas-feiras</p>
                <p><strong>Horário:</strong> 17h às 19h</p>
                <p><strong>Carga Horária:</strong> 2 horas semanais</p>
                <p><strong>Vagas:</strong> 5</p>
            </section>
        </div>
    )
}

export default Servico;
