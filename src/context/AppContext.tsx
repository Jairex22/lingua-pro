import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { User } from "../types";

interface AppContextType {
  xp: number;
  setXp: React.Dispatch<React.SetStateAction<number>>;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
  correctAnswers: number;
  wrongAnswers: number;
  user: User | null;
  setUser: (user: User | null) => void;
  setCorrectAnswers: React.Dispatch<React.SetStateAction<number>>;
  setWrongAnswers: React.Dispatch<React.SetStateAction<number>>;
}
export const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [xp, setXp] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [correctAnswers, setCorrectAnswers] = useState<number>(0);
  const [wrongAnswers, setWrongAnswers] = useState<number>(0);
  const [user, setUser] = useState<User | null>(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  return (
    <AppContext.Provider
      value={{
        xp,
        setXp,
        streak,
        setStreak,
        correctAnswers,
        wrongAnswers,
        user,
        setUser,
        setCorrectAnswers,
        setWrongAnswers
      }}
    >
      {children}
    </AppContext.Provider>
  );
};