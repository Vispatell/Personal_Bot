import { createContext, useState } from "react";
import main from "../config/test-gemini";
import { marked } from "marked";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // Typing effect function
  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 50 * index);
  };

  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);
    setInput("");
    let response;
    
    if (prompt !== undefined) {
      setRecentPrompt(prompt);
      response = await main(prompt);
    } else {
      setPrevPrompts((prev) => [...prev, input]);
      setRecentPrompt(input);
      response = await main(input);
    }


   const safeText = response ?? "";
const htmlContent = marked.parse(safeText);
 console.log(htmlContent);
 
    setLoading(false);

    // Split response into words for typing effect
    const responseArray = htmlContent.split(" ");

    // Display each word with a delay
    for (let i = 0; i < responseArray.length; i++) {
      const nextWord = responseArray[i] + " ";
      delayPara(i, nextWord); // Removed htmlContent parameter
    }
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
