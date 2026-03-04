import { useState, useContext } from "react";
import type { Word } from "../types";
import { speak } from "../utils/speech";
import { AppContext } from "../context/AppContext";
import ProgressBar from "../components/ProgressBar";

interface Props {
  words: Word[];
  languageCode: string;
}

const Quiz: React.FC<Props> = ({ words, languageCode }) => {
  const [index, setIndex] = useState<number>(0);
  const [input, setInput] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);

  const {
    setCorrectAnswers,
    setWrongAnswers
  } = useContext(AppContext);

  const current = words[index];

  const handleSubmit = () => {
    if (input.trim().toLowerCase() === current.answer.toLowerCase()) {
      setCorrectAnswers((prev) => prev + 1);
    } else {
      setWrongAnswers((prev) => prev + 1);
    }

    const nextIndex = index + 1;

    if (nextIndex < words.length) {
      setIndex(nextIndex);
      setProgress(((nextIndex) / words.length) * 100);
      setInput("");
    } else {
      alert("Lección completada 🎉");
      setIndex(0);
      setProgress(0);
    }
  };

  return (
    <div>
      <ProgressBar progress={progress} />

      <h3>{current.question}</h3>

      <button onClick={() => speak(current.answer, languageCode)}>
        🔊 Escuchar
      </button>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Escribe tu respuesta"
      />

      <button onClick={handleSubmit}>Responder</button>
    </div>
  );
};

export default Quiz;