import { useEffect, useState } from "react";
import "./Carousel.css";

import banner1 from "../../../assets/banner1.jpeg";
import banner2 from "../../../assets/banner2.jpeg";
import banner3 from "../../../assets/banner3.png";
import banner4 from "../../../assets/banner4.png";
import banner5 from "../../../assets/banner5.png";
import banner6 from "../../../assets/banner6.jpeg";

const imagens = [banner1, banner2, banner3, banner4, banner5, banner6];
const INTERVALO_MS = 6000;

const Carousel = () => {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);

  // Troca automática; pausa quando o mouse está sobre o banner
  useEffect(() => {
    if (pausado) return;
    const id = setInterval(
      () => setAtual((prev) => (prev + 1) % imagens.length),
      INTERVALO_MS
    );
    return () => clearInterval(id);
  }, [pausado, atual]);

  const anterior = () =>
    setAtual((prev) => (prev - 1 + imagens.length) % imagens.length);
  const proxima = () => setAtual((prev) => (prev + 1) % imagens.length);

  return (
    <section
      className="carousel"
      aria-label="Destaques da loja"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      {imagens.map((src, i) => (
        <div
          key={i}
          className={`carousel-slide${i === atual ? " active" : ""}`}
          aria-hidden={i !== atual}
        >
          <img src={src} alt={`Banner Motor Zone ${i + 1}`} />
        </div>
      ))}

      <button
        type="button"
        className="carousel-nav prev"
        onClick={anterior}
        aria-label="Banner anterior"
      >
        ‹
      </button>
      <button
        type="button"
        className="carousel-nav next"
        onClick={proxima}
        aria-label="Próximo banner"
      >
        ›
      </button>

      <div className="carousel-dots">
        {imagens.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === atual ? "active" : ""}
            onClick={() => setAtual(i)}
            aria-label={`Ir para o banner ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Carousel;
