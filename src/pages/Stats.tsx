import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Stats() {
  const { xp, streak, correctAnswers, wrongAnswers } = useContext(AppContext);

  const total = correctAnswers + wrongAnswers;
  const accuracy = total ? ((correctAnswers / total) * 100).toFixed(1) : 0;

  return (
    <div className="container">
      <h1>Estadísticas 📊</h1>
      <p>XP: {xp}</p>
      <p>Racha: {streak}</p>
      <p>Correctas: {correctAnswers}</p>
      <p>Incorrectas: {wrongAnswers}</p>
      <p>Precisión: {accuracy}%</p>
    </div>
  );
}

export default Stats;