function Result({ resultado }) {
  if (!resultado) {
    return <p className="result-msg result-initial">¡Presioná GIRAR para jugar!</p>;
  }

  if (resultado.gano) {
    return null; // La victoria se muestra en la tarjeta modal
  }

  return <p className="result-msg result-lose">Sin suerte... ¡Intentá de nuevo!</p>;
}

export default Result;