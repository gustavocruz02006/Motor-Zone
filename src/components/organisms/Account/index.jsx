
import { useState } from "react";
import "./Account.css";

const Account = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <main className="account-page">
      <section className="account-welcome">
        <div className="account-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
          </svg>
        </div>

        <h1>Olá, seja bem-vindo!</h1>
        <p>Acesse sua conta e aproveite sua experiência na Motor Zone.</p>

        <button
          className="account-primary-button"
          onClick={() => setShowLogin(!showLogin)}
        >
          {showLogin ? "Voltar" : "Entrar na minha conta"}
        </button>
      </section>

      {showLogin && (
        <section className="account-login">
          <h2>Acesse sua conta</h2>

          <label htmlFor="account-email">E-mail</label>
          <input
            id="account-email"
            type="email"
            placeholder="Digite seu e-mail"
          />

          <label htmlFor="account-password">Senha</label>
          <input
            id="account-password"
            type="password"
            placeholder="Digite sua senha"
          />

          <p className="account-info">
            O acesso à conta será integrado quando o sistema de autenticação
            estiver implementado.
          </p>
        </section>
      )}

      <section className="account-options">
        <h2>Minha conta</h2>

        <div className="account-option">
          <span className="account-option-icon">01</span>
          <div>
            <h3>Meus dados</h3>
            <p>Consulte e atualize seus dados pessoais.</p>
          </div>
        </div>

        <div className="account-option">
          <span className="account-option-icon">02</span>
          <div>
            <h3>Meus pedidos</h3>
            <p>Acompanhe suas compras.</p>
          </div>
        </div>

        <div className="account-option">
          <span className="account-option-icon">03</span>
          <div>
            <h3>Endereços</h3>
            <p>Consulte seus endereços de entrega.</p>
          </div>
        </div>

        <div className="account-option">
          <span className="account-option-icon">04</span>
          <div>
            <h3>Atendimento</h3>
            <p>Entre em contato com a Motor Zone.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Account;
