import { useStore } from "../../../context/StoreContext";
import "./WhatsAppFloat.css";

const WhatsAppFloat = () => {
  const { storeConfig } = useStore();
  if (!storeConfig.whatsapp) return null;

  const text = "Olá! Gostaria de mais informações.";
  const url = `https://wa.me/${storeConfig.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <a
      className="wa-float"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
      </svg>
      <span>Fale conosco</span>
    </a>
  );
};

export default WhatsAppFloat;
