import { createContext, useContext, useState } from "react";

export type Todo = {
  status: "active" | "completed";
  title: string;
  _id: string;
  order: number;
};

type MainContextType = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  theme: "light" | "dark";
  setTheme: React.Dispatch<React.SetStateAction<"light" | "dark">>;
};

const MainContext = createContext<MainContextType | null>(null);

export default function MainProvider({
  children,
  theme,
  setTheme,
}: {
  children: React.ReactNode;
  theme: "light" | "dark";
  setTheme: React.Dispatch<React.SetStateAction<"light" | "dark">>;
}) {
  const [todos, setTodos] = useState<Todo[]>([]);

  const value = { todos, setTodos, theme, setTheme };
  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
}

export const useMainContext = () => {
  const context = useContext(MainContext);

  if (!context)
    throw new Error("useMainContext must be used inside a MainProvider");

  return context;
};
