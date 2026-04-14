import { Link } from 'react-router-dom';
import styles from './Contato.module.css';

function Contato() {
    return (
        <section className={`page ${styles.contatoPage}`}> 
            <h2>Unidade II (Dança, Teatro e Artesanato)</h2>
            <p>Avenida Joaquim Alves Corrêa, nº 4.033, Jardim Santo Antônio.</p>
            <p>Telefone: (19) 3871-3646</p>
            <p>Horário de Atendimento: Segunda a sexta-feira, das 8h às 17h</p>
            
            <p>------------------------------------------------------------------------------------------------------------------------------</p>
            
            <h2>Canais Digitais e Gerais</h2>
            <p>E-mail: scultura@valinhos.sp.gov.br</p>
            <p>Instagram: @centroculturalvicentemusselli</p>
            <p>Secretaria de Cultura e Turismo: Localizada na Rua Dom João VI, nº 82, Jardim Planalto.</p>
            <p>Telefone: (19) 3849-7790</p>

            <div className={styles.containerBotao}>
                <Link to="/formulario" className={styles.botaoFormulario}>
                    Ir para Cadastro 🩰
                </Link>
            </div>
        </section>
    );
}

export default Contato;
