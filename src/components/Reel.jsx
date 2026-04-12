function Reel({ simbolo, girando, ganador }) {
  let className = "reel-wrapper";
  if (girando)      className += " reel-spinning";
  if (ganador)      className += " reel-winner";

  return (
    <div className={className}>
      <span className={`reel-symbol ${girando ? "symbol-blur" : ""} ${ganador ? "symbol-pulse" : ""}`}>
        {simbolo}
      </span>
    </div>
  );
}

export default Reel;