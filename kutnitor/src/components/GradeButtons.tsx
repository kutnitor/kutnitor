import { useMediaQuery } from "@mui/material";
import { GradeType } from "../types/gradeType";
import { useEffect, useState } from "react";
import type { Tag } from "../types/tag";
import { apiService } from "../utils/apiService";
import { useArticle } from "../contexts/ArticleContext";

interface GradeButtonsProps {
  sendGrade: (tags: Tag[], grade: GradeType | null) => void;
}

const GradeButtons = ({ sendGrade } : GradeButtonsProps) => {
  const isSmallDevice = useMediaQuery('(max-width:830px)');

  const [allTags, setAllTags] = useState<{ id: string, name: string }[]>([]);
  const { selectedTags, selectedGrade, setSelectedGrade, setSelectedTags } = useArticle();

  useEffect(() => {
    const fetchTags = async () => {
      const tags = await apiService.getTags();
      setAllTags(tags);
    };

    fetchTags();
  }, []);

  const toggleTag = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      setSelectedTags([...selectedTags.filter((tag) => tag !== tagId)]);
    } else {
      setSelectedTags([...selectedTags, tagId]);
    }
  };

  const buttons = [
    { type: GradeType.Negative, bgColor: "bg-red-500", borderColor: "border-red-500", hoverColor: "hover:bg-red-100" },
    { type: GradeType.Neutral, bgColor: "bg-yellow-400", borderColor: "border-yellow-400", hoverColor: "hover:bg-yellow-100" },
    { type: GradeType.Positive, bgColor: "bg-green-400", borderColor: "border-green-400", hoverColor: "hover:bg-green-100" },
    { type: GradeType.Irrelevant, bgColor: "bg-blue-400", borderColor: "border-blue-400", hoverColor: "hover:bg-blue-100" }
  ]

  return (
    <footer className={`flex space-x-2 p-2 ${isSmallDevice ? "flex-col" : "flex-row"}`}>
      <div className="flex flex-col space-y-2 w-full text-center">
        <section className="flex items-center w-full overflow-x-auto">
          {
            allTags.length > 0 ? (
              allTags.map((tag, index) => (
                <button
                  key={index}
                  className={
                    `cursor-pointer w-full border-gray-600 border-l-2 border-y-2
                    ${isSmallDevice ? "text-sm p-1" : "p-2"}
                    ${index == 0 && "rounded-l-lg"}
                    ${index == allTags.length - 1 && "rounded-r-lg border-r-2"}
                    ${selectedTags.includes(tag.id) ? "bg-[#cedbff] text-black font-bold" : "bg-white hover:bg-[#dfe8ff] text-black font-medium"}`
                  }
                  onClick={() => toggleTag(tag.id)}
                >
                  {tag.name}
                </button>
              ))
            ) : (
              <p className="text-gray-500">Loading tags...</p>
            )
          }
        </section>
        <section className={`flex items-center w-full justify-between ${isSmallDevice ? "space-x-1" : "space-x-4"}`}>
          {
            buttons.map((button) => (
              <button
                key={button.type}
                className={
                  `${button.borderColor} cursor-pointer rounded-lg w-full
                  ${isSmallDevice ? "text-sm py-1 border-2" : "text-lg py-2 border-4"}
                  ${selectedGrade === button.type ?
                    `font-bold ${button.bgColor}` :
                    `font-medium bg-white ${button.hoverColor}`}`
                }
                onClick={() => setSelectedGrade(button.type)}
              >
                {button.type.toString()}
              </button>
            ))
          }
        </section>
      </div>
      {
        isSmallDevice ?
        <button
          className="bg-[#b5c9ff] text-black rounded-lg mt-2 p-2 w-full cursor-pointer"
          onClick={() => sendGrade(allTags.filter(tag => selectedTags.some(t => t == tag.id)), selectedGrade)}
        >
          <i className="fa fa-check mx-2" aria-hidden="true"></i>
          Grade
        </button> :
        <button
          className="flex flex-col items-center justify-center min-w-24 hover:bg-[#a7bfff] bg-[#b5c9ff] text-black rounded-lg cursor-pointer font-medium"
          onClick={() => sendGrade(allTags.filter(tag => selectedTags.some(t => t == tag.id)), selectedGrade)}
        >
          <i className="fa fa-2x fa-check m-1" aria-hidden="true"></i>
          Grade
        </button>
      }
    </footer>
  );
}

export default GradeButtons;