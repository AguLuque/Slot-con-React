import { useState } from "react";
import Reel from "./Reel";
import Result from "./Result";

const SIMBOLOS = ["🍒", "🍋", "7️⃣"];

function getRandom() {
  return SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];
}

function SlotM() {
  const [reel1, setReel1] = useState("🎰");
  const [reel2, setReel2] = useState("🎰");
  const [reel3, setReel3] = useState("🎰");

  const [girando, setGirando]   = useState(false);
  const [gano, setGano]         = useState(null);
  const [balance, setBalance]   = useState(1000);
  const [ganancia, setGanancia] = useState(0);
  const [jugadas, setJugadas]   = useState(0);
  const [apuesta, setApuesta]   = useState(10);

  function subirApuesta() {
    if (apuesta < 100) setApuesta(apuesta + 10);
  }

  function bajarApuesta() {
    if (apuesta > 10) setApuesta(apuesta - 10);
  }

  function handleGirar() {
    if (girando || balance < apuesta) return;

    setBalance((b) => b - apuesta);
    setJugadas((j) => j + 1);
    setGano(null);
    setGirando(true);

    const s1 = getRandom();
    const s2 = getRandom();
    const s3 = getRandom();

    setReel1("🎰"); setReel2("🎰"); setReel3("🎰");

    setTimeout(() => setReel1(s1));
    setTimeout(() => setReel2(s2));
    setTimeout(() => {
      setReel3(s3);
      setGirando(false);

      if (s1 === s2 && s2 === s3) {
        const premio = apuesta * 10;
        setGano(true);
        setBalance((b) => b + premio);
        setGanancia((g) => g + premio);
      } else {
        setGano(false);
      }
    }, 1400);
  }

  return (
    <div className="casino-wrapper">
      <h2 className="casino-title">CASINO CON REACT</h2>
      <p className="casino-subtitle">Slot Machine</p>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Balance</span>
          <span className="stat-value">${balance}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Ganancia</span>
          <span className="stat-value">${ganancia}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Jugadas</span>
          <span className="stat-value">{jugadas}</span>
        </div>
      </div>

      <div className="machine-body">
        <div className="reels-row">
          <Reel simbolo={reel1} girando={girando} ganador={gano === true} />
          <Reel simbolo={reel2} girando={girando} ganador={gano === true} />
          <Reel simbolo={reel3} girando={girando} ganador={gano === true} />
        </div>
        

        {/* Control de apuesta */}
        <div className="bet-row">
          <span className="bet-label">Apuesta</span>
          <div className="bet-controls">
            <button className="bet-btn" onClick={bajarApuesta} disabled={girando || apuesta === 10}>−</button>
            <span className="bet-amount">${apuesta}</span>
            <button className="bet-btn" onClick={subirApuesta} disabled={girando || apuesta === 100}>+</button>
          </div>
        </div>

        <button
          className={`spin-btn ${girando ? "spin-btn--girando" : ""}`}
          onClick={handleGirar}
          disabled={girando || balance < apuesta}
        >
          {girando ? "GIRANDO..." : "  GIRAR"}
        </button>

        <Result resultado={gano === null ? null : { gano }} />

        <p className="symbols-ref">🍒 Cereza &nbsp;|&nbsp; 🍋 Limón &nbsp;|&nbsp; 7️⃣ Siete &nbsp;— Premio: apuesta ×10</p>
      </div>

      {gano === true && (
        <div className="win-overlay" onClick={() => setGano(null)}>
          <div className="win-card" onClick={(e) => e.stopPropagation()}>
            <div className="win-title-text">¡GANASTE!</div>
            <div className="win-symbols">{reel1} {reel2} {reel3}</div>
            <div className="win-prize-label">Premio</div>
            <div className="win-prize">${apuesta * 10}</div>
            <div className="win-mult">Apuesta ${apuesta} × 10</div>
            <button className="win-close-btn" onClick={() => setGano(null)}>
              Cobrar y seguir
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SlotM;