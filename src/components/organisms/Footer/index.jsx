import { useStore } from "../../../context/StoreContext";
import "./Footer.css";

const Footer = () => {
  const { storeConfig } = useStore();
  const ano = new Date().getFullYear();

  return (
    <footer id="sobre" className="site-footer">
      <div className="footer-grid">
        <div>
          <h3>{storeConfig.nomeEstabelecimento}</h3>
          <p>{storeConfig.descricao}</p>
        </div>

        <div>
          <h4>Atendimento</h4>
          <p>{storeConfig.endereco}</p>
          <p>{storeConfig.horarioFuncionamento}</p>
        </div>

        <div>
          <h4>Contato</h4>
          <p>WhatsApp: {storeConfig.whatsapp}</p>
          <p>Instagram: {storeConfig.instagram}</p>
          <p>E-mail: {storeConfig.email}</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {ano} {storeConfig.nomeEstabelecimento}. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;
