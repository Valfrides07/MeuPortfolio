import styles from "./Header.module.css";

function Header() {
  return (
    <section>
      
      <header id="Header" className={styles.NavHeader}>
        <img className={styles.Img_Header} src="./Logo/Logotipo_portifolio.png" alt="Logo" />

        {/* Adicionar Link interno que ao ser clicado volta para o topo da pagina */}
        <a className={styles.h2_MeuNome} href="#">
          Valfrides Fernandes
        </a>

        <div className={styles.DivBotao}>
          <button className={styles.BtnContato}>
            <a className={styles.LinkContato} href="#">
              Contato
            </a>
          </button>
        </div>
      </header>
    </section>
  );
}

export default Header;
