import styles from "./Home.module.css";

function Home() {
  return (
    <main className={styles.MainHome}>
      
      <section className={styles.SectionHome}>
        <div className={styles.DivConteudo}>

          {/* Div de apresentação sobre mim */}
          <div>

            {/* Descrição */}
            <h1 className={styles.H1Titulo}>
            <span className={styles.SpanStacks}>Desenvolvedor Front-end{" "}</span>
              focado em criação de aplicações web modernas e escaláveis, com experiência em{ " " }

              <span className={styles.SpanStacks}>
                backend utilizando Python e bancos de dados SQL, 
                </span> 

            </h1>

            <p className={styles.ParagafroSubtitulo}>
              Morador de Praia Grande - SP, estudante de Sistemas de Informação
              pela Universidade Santa Cecília (Santos/SP). Atuo com foco em
              desenvolvimento Front-end utilizando React e Next.js, com
              interesse em arquitetura de aplicações e integração com APIs.
              Também busco evoluir em áreas complementares como dados, Java e
              aprofundamento em Python, visando construir uma base sólida e
              versátil. Procuro oportunidade para atuar em projetos reais,
              contribuindo com organização, lógica e crescimento contínuo.
            </p>

            {/* Botao que faz a tela scrollar para os projetos */}
            <button className={styles.BtnProjetos}>
              <a className={styles.LinkProjetos} href="#SectionProjetos">
                Ver projetos

                <img
                  className={styles.IconSeta}
                  src="./icon/Seta_Baixo_Projetos.png"
                  alt="Icon_Seta"
                />
              </a>
            </button>
            
            {/* Botao que encaminha para o Github */}
            <button className={styles.BtnGithub}>

              {/*Link pro Github */}
              <a className={styles.LinkProjetos} href="https://github.com/Valfrides07">
                Meu Github
        
                <img
                  className={styles.IconGithub}
                  src="./icon/icon_github.png"
                  alt="Icon_Github"
                />
              </a>
            </button>
          </div>
        </div>

        {/*Card personalizado com infos  */}
        <div className={styles.CodeCard}>
          
          <div className={styles.CodeHeader}>
            <pre className={styles.CodeContent}>
              {`const dev = {
                name: "Valfrides Fernandes",
                focus: ["front-end","Backend", "APIs", "Dados"],
                stack: ["React", "Next.js", "TypeScript", "Python"],
                learning: ["Python", "Dados", "Java"],
                status: "disponível para estágio e vaga Junior"
              };`}
            </pre>
        </div>
      </div>
      </section>

    {/* Secão com as Stacks */}
    <section className={styles.SectionStacks}>
      <div className={styles.DivStacks}>
        
        <h1 className={styles.h1_Stack}>
          <span className={styles.SpanStacks}>Tecnologias</span> que possuo conhecimentos
        </h1>
        
        {/* Div das Stacks */}
        <div className={styles.ContainerCards}>

          {/* JS */}
          <div className={styles.CardJS}>
            <img src="/icon/icons8-javascript-48.png" className={styles.IconJS} />
            <h2 className={styles.h2_Javascript}>JAVASCRIPT</h2>
          </div>

          {/* REACT */}
          <div className={styles.CardReact}>
            <img src="/icon/icons8-react-24.png" className={styles.IconReact} />
            <h2 className={styles.h2_React}>REACT</h2>
          </div>

          {/* TS */}
          <div className={styles.CardTS}>
            <img src="/icon/icons-TS.png" className={styles.IconTS} />
            <h2 className={styles.h2_TS}>TYPESCRIPT</h2>
          </div>
          
          {/* HTML */}
          <div className={styles.CardHTML}>
            <img src="/icon/icons8-html-48.png" className={styles.IconHTML} />
            <h2 className={styles.h2_HTML}>HTML</h2>
          </div>
          
          {/* CSS */}
          <div className={styles.CardCSS}>
            <img src="/icon/icons8-css-24.png" className={styles.IconCSS} />
            <h2 className={styles.h2_CSS}>CSS</h2>
          </div>

          {/* PYTHON */}
          <div className={styles.CardPY}>
            <img src="/icon/icons8-python-48.png" className={styles.IconPY} />
            <h2 className={styles.h2_Python}>PYTHON</h2>
          </div>
          
          {/* SQL */}
          <div className={styles.CardSQL}>
            <img src="/icon/icons8-sql-48.png" className={styles.IconSQL} />
            <h2 className={styles.h2_SQL}>SQL</h2>
          </div>

          {/* ADICIONAR FUTURAS STACKS AQUI */}

        </div>

      </div>
    </section>
    
    {/* Seção de Projetos */}
    <section className={styles.SectionProjetos}>
      <h1 className={styles.H1_Projetos}>Projetos desenvolvidos</h1>
      
      {/* os cards de projetos podem ser iguais aos de Stacks */}
      <div id="SectionProjetos" className={styles.DivProjetos}>

         {/* Projeto Hover */}
          <div className={styles.Projeto_Hover}>
            <a className={styles.LinkCard} href="https://github.com/Valfrides07/Hover">
            <img src="/Image_Projetos/print-Hover.png" className={styles.ImgHover}/>
            <h2 className={styles.Name_Hover}>Hover: Integração com a API RAWG</h2>
           </a>
          </div>

          {/* Projeto Gerador de Senha */}
          <div className={styles.Projeto_Gen}>
          <a className={styles.LinkCard} href="https://github.com/Valfrides07/Gerador-de-Senha">
            <img src="/Image_Projetos/print-Gen.png" className={styles.ImgGen} />
            <h2 className={styles.Name_Gen}>Gen: Gerador de senhas</h2>
            </a>
          </div>

          {/* Projeto 3 */}
          <div className={styles.Projeto_Hover}>
            <img src="#" className={styles.ImgHover} />
            <h2 className={styles.Name_Hover}>Hover</h2>
          </div>

          
          {/* Projeto 4 */}
          <div className={styles.Projeto_Hover}>
            <img src="#" className={styles.ImgHover} />
            <h2 className={styles.Name_Hover}>Hover</h2>
          </div>

      </div>
    </section>
    
    {/* Section de Contatos */}
    <section className={styles.Contato}>
      <div>
        
      </div>

    </section>
  </main>
  );
}

export default Home;
