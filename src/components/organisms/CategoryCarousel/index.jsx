import { useRef } from "react";
import "./CategoryCarousel.css";

const CategoryCarousel = ({ categories, selected, onSelect }) => {
  const trackRef = useRef(null);

  const scroll = (direcao) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direcao * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="cat-carousel">
      <button
        type="button"
        className="cat-nav prev"
        onClick={() => scroll(-1)}
        aria-label="Categorias anteriores"
      >
        ‹
      </button>

      <div className="cat-track" ref={trackRef}>
        {categories.map((cat) => {
          const ativa = selected === cat.nome;
          const classes = ["cat-card"];
          if (ativa) classes.push("active");
          if (cat.isAll) classes.push("is-all");

          return (
            <button
              key={cat.nome}
              type="button"
              className={classes.join(" ")}
              aria-pressed={ativa}
              onClick={() => onSelect(cat.nome)}
            >
              <div className="cat-card-media">
                {!cat.isAll && cat.imagem ? (
                  <img
                    src={cat.imagem}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <span className="cat-card-initial">
                    {cat.isAll ? "★" : cat.nome.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>

              <div className="cat-card-info">
                <strong>{cat.nome}</strong>
                <span>
                  {cat.total} {cat.total === 1 ? "item" : "itens"}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="cat-nav next"
        onClick={() => scroll(1)}
        aria-label="Próximas categorias"
      >
        ›
      </button>
    </div>
  );
};

export default CategoryCarousel;
