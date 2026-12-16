import "./Benefits.css";

const beneficios = [
  { icone: "🚚", titulo: "Frete Grátis", texto: "Confira as regras" },
  { icone: "📍", titulo: "Nossas Lojas", link: "#sobre", texto: "Encontre a mais próxima" },
  { icone: "💳", titulo: "Até 10% OFF", texto: "No PIX" },
  { icone: "💰", titulo: "Até 10X", texto: "Sem juros" },
];

const Benefits = () => {
  return (
    <section className="benefits">
      {beneficios.map((b) => (
        <div className="benefit-item" key={b.titulo}>
          <span className="benefit-icon">{b.icone}</span>
          <div>
            <h3>{b.titulo}</h3>
            {b.link ? <a href={b.link}>{b.texto}</a> : <p>{b.texto}</p>}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Benefits;
