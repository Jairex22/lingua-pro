import { languages } from "../data/languages";
import Quiz from "./Quiz";

interface Props {
  languageKey: string;
}

const Lesson: React.FC<Props> = ({ languageKey }) => {
  const language = languages[languageKey];

  return (
    <div>
      <h2>Aprendiendo {language.name}</h2>
      <Quiz words={language.words} languageCode={language.code} />
    </div>
  );
};

export default Lesson;