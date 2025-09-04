import React, { createContext, useContext, useState, type ReactNode } from "react";
import type { Article } from "../types/article";
import type { GradeType } from "../types/gradeType";
import type { Tag } from "../types/tag";

type ArticleContextType = {
  article: Article | null;
  setArticle: React.Dispatch<React.SetStateAction<Article | null>>;
  selectedGrade: GradeType | null;
  setSelectedGrade: React.Dispatch<React.SetStateAction<GradeType | null>>;
  selectedTags: string[];
  setSelectedTags: React.Dispatch<React.SetStateAction<string[]>>;
};

const ArticleContext = createContext<ArticleContextType | undefined>(undefined);

export const ArticleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [article, setArticle] = useState<Article | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<GradeType | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  return (
    <ArticleContext.Provider value={{ article, setArticle, selectedGrade, setSelectedGrade, selectedTags, setSelectedTags }}>
      {children}
    </ArticleContext.Provider>
  );
};

export const useArticle = () => {
  const context = useContext(ArticleContext);
  if (!context) {
    throw new Error("useArticle must be used within an ArticleProvider");
  }
  return context;
};