import { Switch, Tooltip, useMediaQuery, Zoom } from "@mui/material";
import { useEffect, useState } from "react";
import { useSnackbar } from "../contexts/SnackbarContext";
import { Article } from "../types/article";
import { apiService } from "../utils/apiService";
import { SortType } from "../types/sortType";
import { GradeType } from "../types/gradeType";
import Appbar from "../components/Appbar";
import GradeButtons from "../components/GradeButtons";
import type { Tag } from "../types/tag";
import { useArticle } from "../contexts/ArticleContext";

const Home = () => {
  const { showSnackbar } = useSnackbar();
  const {article, setArticle, setSelectedGrade, setSelectedTags} = useArticle();

  const isSmallDevice = useMediaQuery('(max-width:830px)');

  const [allCountries, setAllCountries] = useState<{ id: string, name: string }[]>([]);
  const [translated, setTranslated] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedSortType, setSelectedSortType] = useState<SortType>(SortType.Oldest);
  const [previousArticle, setPreviousArticle] = useState<Article | null>(null);

  useEffect(() => {
    getNextArticle(selectedSortType, selectedCountry);

    const fetchTagsAndCountries = async () => {
      const countries = await apiService.getCountries();
      setAllCountries(countries);
    }

    fetchTagsAndCountries();
  }, []);

  const getNextArticle = async (sortType: SortType, country: string) => {
    const newArticle = sortType === SortType.Newest ?
    await apiService.getLatestArticle(country) :
    await apiService.getOldestArticle(country);
    setArticle(newArticle);
    setSelectedTags([]);
    setSelectedGrade(null);
    return newArticle;
  };

  const getPreviousArticle = async () => {
    if (!previousArticle) {
      showSnackbar("No previous article available", "info");
      return;
    }
    setArticle(previousArticle);
    setSelectedTags(previousArticle.tags.map(tag => tag.id));
    setSelectedGrade(previousArticle.gradeType as GradeType);
    setPreviousArticle(null);
    showSnackbar("Switched to previous article", "info");
  };

  const sendGrade = async (tags: Tag[], selectedGrade: GradeType | null) => {
    try {
      if (!selectedGrade) {
        showSnackbar("Please select a grade before submitting", "error");
        return;
      }
      if (!article) {
        showSnackbar("No article available to grade", "error");
        return;
      }
      await apiService.sendGrade(article.id, selectedGrade, tags.map(tag => tag.id));
      showSnackbar("Article graded successfully", "success");
      setPreviousArticle(Article.fromJSON({
        ...article,
        gradeType: selectedGrade,
        tags: tags
      }));

      const newArticle = await getNextArticle(selectedSortType, selectedCountry);
      setArticle(newArticle);
    } catch (error: any) {
      if (error.response?.data?.error === "NO_ARTICLE_FOR_COUNTRY") {
        showSnackbar("No more articles for " + selectedCountry, "error");
        showSnackbar("Changing to all countries", "info");
        setSelectedCountry("");
        await getNextArticle(selectedSortType, "");
        return;
      }
      console.error("Error sending grade:", error);
      showSnackbar("Failed to send grade", "error");
    }
  };

  const handleSwitchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      if (!article?.translated_article && !article?.translated_title) {
        showSnackbar("No translated version available for this article", "error");
      }
      else if (!article?.translated_article) {
        showSnackbar("No translated article available, only title will be shown", "error");
      }
      else if (!article?.translated_title) {
        showSnackbar("No translated title available, only article will be shown", "error");
      }
    }
    setTranslated(event.target.checked);
    showSnackbar(`Translated version ${event.target.checked ? "enabled" : "disabled"}`, "info");
  };

  const changeCountry = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newCountry = event.target.value;
    const previousCountry = selectedCountry;
    setSelectedCountry(newCountry);
    try {
      await getNextArticle(selectedSortType, newCountry);
      showSnackbar(`Country changed to ${newCountry.length > 0 ? allCountries.find(country => country.id == newCountry)?.name ?? newCountry : "all countries"}`, "info");
    }
    catch (error) {
      console.error("Error fetching article for selected country:", error);
      setSelectedCountry(previousCountry); // Revert to previous country if error occurs
      showSnackbar(`Failed to fetch article for ${allCountries.find(country => country.id == newCountry)?.name ?? newCountry}`, "error");
    }
  };

  const changeSortType = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newSortType = event.target.value as SortType;
    setSelectedSortType(newSortType);
    try {
      getNextArticle(newSortType, selectedCountry);
      showSnackbar(`Changed to see ${newSortType === SortType.Oldest ? "old" : "new"} articles first`, "info");
    }
    catch (error) {
      console.error("Error fetching article for selected country:", error);
      showSnackbar(`Failed to fetch article`, "error");
    }
  };

  if (!article) {
    return (
      <div className="h-screen w-full flex bg-white items-center justify-center">
        <div
          className="w-28 h-28 border-[16px] border-white rounded-full animate-spin"
          style={{ borderTopColor: '#3498db', borderBottomColor: '#3498db' }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      <Appbar />
      <main className={`flex flex-col py-2 w-full space-y-2 h-full ${isSmallDevice ? "overflow-y-auto" : "overflow-hidden flex-1 "}`}>
        <section className={`flex items-center w-full px-4 ${isSmallDevice ? "flex-col justify-start space-y-2 py-0" : "flex-row justify-between py-2"}`}>
          <div className="flex items-center justify-center">
            <Switch onChange={handleSwitchChange} sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "#9fb8fd",
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "#9fb8fd",
              },
            }}/>
            <p className={`text-center ${isSmallDevice ? "text-lg" : "text-2xl"} font-bold`}>Translated Version</p>
            <div className="flex items-center justify-center space-x-4 ml-8">
              <Tooltip title="Open article link" enterDelay={200} slots={{ transition: Zoom }} sx={{ zIndex: 10, fontSize: 15 }}>
                <a href={article.link} target="_blank" rel="noopener noreferrer" className="flex items-center bg-[#b5c9ff] hover:bg-[#a7bfff] rounded-lg p-2">
                  <i className="fa fa-link cursor-pointer" style={{fontSize: "20px", height: "20px", width: "20px"}} aria-hidden="true"></i>
                </a>
              </Tooltip>
              <Tooltip title="Go back to previous article" enterDelay={200} slots={{ transition: Zoom }} sx={{ zIndex: 10, fontSize: 15 }}>
                <button className="flex items-center bg-[#b5c9ff] hover:bg-[#a7bfff] rounded-lg p-2 cursor-pointer" onClick={getPreviousArticle}>
                  <i className="fa fa-undo" style={{fontSize: "20px", height: "20px", width: "20px"}} aria-hidden="true"></i>
                </button>
              </Tooltip>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-4">
            <select value={selectedSortType} className="bg-white border-2 border-gray-500 rounded-lg p-2 cursor-pointer" onChange={changeSortType}>
              <option value={SortType.Oldest}>Old articles first</option>
              <option value={SortType.Newest}>New articles first</option>
            </select>
            <select value={selectedCountry} className="bg-white border-2 border-gray-500 rounded-lg p-2 cursor-pointer" onChange={changeCountry}>
              <option value="">Select Country</option>
              {allCountries.map((country, index) => (
                <option key={index} value={country.id}>{country.name}</option>
              ))}
            </select>
          </div>
        </section>
        <section className={`flex flex-col flex-1 w-full ${isSmallDevice ? "px-2 space-y-2" : "p-4 space-y-4 overflow-y-auto"}`}>
          <p className="text-3xl font-bold">
            {translated ? article.translated_title ?? article.title : article.title}
          </p>
          <p className="text-md text-gray-500">
            {`${article.country} - ${article.newspaper} - ${article.pubDate.toDateString()}`}
          </p>
          <p className="text-lg leading-8">
            {translated ? article.translated_article ?? article.body : article.body}
          </p>
        </section>
      </main>
      <GradeButtons sendGrade={sendGrade}/>
    </div>
  );
}

export default Home;