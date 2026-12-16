
import { Link } from "react-router-dom";
import "../NotFound/index.jsx";

const NotFound = ({ error }) => {
  return (
    <section className="not-found">
      <h1>404</h1>

      <h2>Página não encontrada!</h2>

      <p>
        {error || "Desculpe, não encontramos o que você procura."}
      </p>

      <Link to="/">
        Voltar para a loja
      </Link>
    </section>
  );
};

export default NotFound;
