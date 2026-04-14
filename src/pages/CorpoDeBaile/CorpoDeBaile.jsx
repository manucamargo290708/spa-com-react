import styles from './CorpoDeBaile.module.css';
import FotoCorpoDeBaile from '../../assets/img/corpo-de-baile.png';
import Integrantes from '../../assets/img/integrantes-corpo-de-baile.png';

function CorpoDeBaile() {
    return (
        <container>
        <section className={`page ${styles.corpoDeBailePage}`}> 
        <h1><strong>"CORPO DE BAILE"</strong></h1>
        <div className={styles.imageContainer}>
                <img src={FotoCorpoDeBaile} alt="corpo-de-baile" className={styles.mainImage}/>
        </div>
        <p>------------------------------------------------------------------------------------------------------------------------------</p>
            <h2 className={styles.title}>Retorno e Títulos em 2022</h2>
            <ul>
                <li><strong>Campos do Jordão (Maio):</strong> Total de 7 premiações entre o Corpo de Baile e o Pré-Corpo.</li>
                <li><strong>Marília (Março):</strong> 4 Primeiros Lugares (Jazz Avançado, Neoclássico Avançado, Jazz Júnior 2 e Clássico Livre); Melhor Coreógrafo: Prêmio concedido a Danilo Coelho.</li>
                <li><strong>Passo de Arte Grand Prix:</strong>  3º lugar na categoria Conjunto Jazz Avançado na seletiva de Indaiatuba.</li>
            </ul>
            <p>------------------------------------------------------------------------------------------------------------------------------</p>
            <h2 className={styles.title}>Principais Premiações de 2023</h2>
            <ul>
                <li><strong>23º Valinhos em Dança:</strong> 1º Lugar na categoria Jazz Avançado com nota máxima em técnica; 2º Lugar em Neoclássico Conjunto.</li>
                <li><strong>Mostra de Dança de Indaiatuba:</strong> 1º Lugar em Conjunto Contemporâneo.</li>
                <li><strong>Festival de Dança de Salto (Arte em Cena):</strong>  Premiações expressivas nas categorias de Duo e Trio de Jazz</li>
            </ul>
            <p>------------------------------------------------------------------------------------------------------------------------------</p>
            <h2 className={styles.title}>Marcos de 2024</h2>
            <ul>
                <li><strong>Festival de Dança de Joinville:</strong> Seleção Oficial para os Palcos Abertos com as coreografias "Maré" e "Em um olhar".</li>
                <li><strong>Câmara Municipal de Valinhos:</strong> Recebimento de Moção de Congratulações (nº 132/2024) pelos resultados de excelência em competições estaduais.</li>
                <li><strong>Festival Arte em Cena (Salto):</strong>  Premiações de 1º e 2º lugares em variações de repertório e conjuntos de Jazz.</li>
            </ul>
            <p>------------------------------------------------------------------------------------------------------------------------------</p>
            <h2 className={styles.title}>Conquistas em 2025</h2>
            <ul>
                <li><strong>24º Valinhos em Dança:</strong> 7 Primeiros Lugares e 2 Segundos Lugares para o Corpo de Baile; 1º Lugar em duas coreografias para o grupo Hip Hop Collective.</li>
                <li><strong>Festival Cultivart (Americana):</strong> Conquista de 8 premiações em diversos estilos, incluindo o 1º lugar em Ballet Clássico de Repertório com a coreografia "Le Papillon".</li>
                <li><strong>11ª Tríad Prêmio de Dança (Vinhedo):</strong>  4 Premiações de pódio para coreografias de conjunto e duo.</li>
            </ul>
            <p>------------------------------------------------------------------------------------------------------------------------------</p>
            <h2 className={styles.title}>Destaques de 2026</h2>
            <ul>
                <li><strong>Gala do Centro Cultural (Abril):</strong> O grupo realizou recentemente uma apresentação de gala no Teatro Darci Rossi, com coreografias de alto nível técnico em Ballet Clássico, Jazz e Danças Urbanas, que serão enviadas para a seletiva do Festival de Dança de Joinville.</li>
                <li><strong>25º Valinhos em Dança:</strong> Mais de 8 premiações em diversas categorias, além de prêmio de melhor coreógrafo e de melhor bailarina.</li>
            </ul>    
        </section>

        <h1> ---------- Integrantes do Corpo de Baile ---------- </h1>
        <div className={styles.imageContainer}>
                <img src={Integrantes} alt="integrantes-corpo-de-baile" className={styles.mainImage}/>
        </div>  
        <h3>Diretores: Alessandra Pozzuto e Danilo Coelho</h3>

        </container>

    )
}


export default CorpoDeBaile