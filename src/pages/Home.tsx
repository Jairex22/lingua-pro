import { useState } from "react";
import { languages } from "../data/languages";
import Lesson from "../pages/Lesson";

const Home = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<string>("english");

  return (
    <div className="container">
      <h1>LinguaPro 🌎</h1>

      <select
        value={selectedLanguage}
        onChange={(e) => setSelectedLanguage(e.target.value)}
      >
        {Object.keys(languages).map((key) => (
          <option key={key} value={key}>
            {languages[key].name}
          </option>
        ))}
      </select>

      <Lesson languageKey={selectedLanguage} />
    </div>
  );
};

export default Home;