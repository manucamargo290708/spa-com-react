import styles from './Sobre.module.css';

function Sobre() {
    return (
        <section className={`page ${styles.sobrePage}`}> 
            <h2 className={styles.title}>Sobre</h2>
            <p>
                O Centro Cultural Vicente Musselli, em Valinhos, é referência regional no ensino gratuito de artes. Mantido pela Prefeitura, ele oferece formação de alta qualidade para todas as idades, dividida em duas unidades principais.
            </p>
            <p>
                Na Unidade II, o foco é o movimento: lá você encontra modalidades como Ballet Clássico e Jazz. Além de muitas outras modalidades, como hip hop, contemporâneo, teatro, sapateado etc. A escola é famosa por seu Corpo de Baile, que já conquistou diversos prêmios e até certificações internacionais.

            </p>
            <p>
                Para participar, o aluno deve ser morador de Valinhos e possuir o cartão iCidadão. As matrículas abrem anualmente (geralmente no início do ano), e as vagas são disputadas devido ao excelente nível dos professores e à gratuidade total dos cursos.
            </p>
        </section>
    )
}

export default Sobre