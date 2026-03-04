import React from "react";
import { languages } from "../data/languages";

interface Props {
  selectedLanguage: string;
  onChange: (language: string) => void;
}

const LanguageSelector: React.FC<Props> = ({
  selectedLanguage,
  onChange,
}) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ fontWeight: "bold" }}>
        Selecciona un idioma:
      </label>

      <select
        value={selectedLanguage}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginTop: "10px",
          borderRadius: "8px",
        }}
      >
        {Object.entries(languages).map(([key, language]) => (
          <option key={key} value={key}>
            {language.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;