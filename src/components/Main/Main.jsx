import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import styles from "./Main.module.css";
import { Context } from "../../context/context";
const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input,
  } = useContext(Context);

  return (
    <div className={styles.main}>
      {/* Nav section of main */}
      <div className={styles.nav}>
        <p>vishv</p>
        <img src={assets.man} alt="" />
      </div>
      {/* Greeting section */}
      {!showResult ? (
        <>
          <div className={styles.mainContainer}>
            <div className={styles.greet}>
              <p>
                <span>Hello, Friend.</span>
              </p>
              <p>What would you like to know about Vishv?</p>
            </div>
            <div className={styles.cards}>
              <div className={styles.card} onClick={() => onSent("Tell me about vishv in short ?")}>
                <p>Tell me about vishv in short ?</p>
                <img src={assets.user} alt="" />
              </div>
              <div className={styles.card} onClick={() => onSent("What are vishv's skills ?")}>
                <p>What are vishv's skills ?</p>
                <img src={assets.skills} alt="" />
              </div>
              <div className={styles.card} onClick={() => onSent("What are vishv's hobbies ?")}>
                <p>What are vishv's hobbies ?</p>
                <img src={assets.playing_cards} alt="" />
              </div>
              <div className={styles.card} onClick={() => onSent("what projects has Vishv built ?")}>
                <p>What projects has Vishv built ?</p>
                <img src={assets.code} alt="" />
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.result}>
          <div className={styles.resultTitle}>
            <img src={assets.man} alt="" />
            <p>{recentPrompt}</p>
          </div>
          <div className={styles.resultData}>
            <img src={assets.minion} alt="" />
            {loading ? (
              <div className={styles.loader}>
                <hr />
                <hr />
                <hr />
              </div>
            ) : (
              <p
                className={styles.geminiResponse}
                dangerouslySetInnerHTML={{ __html: resultData }}
              ></p>
            )}
          </div>
        </div>
      )}

      {/* bottom section */}
      <div className={styles.mainBottom}>
        <div className={styles.searchBox}>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Ask me anything about vishv..."
          />
          <div>
            {input ? (
              <img onClick={() => onSent()} src={assets.send_icon} alt="" />
            ) : null}
          </div>
        </div>
        <p className={styles.bottomInfo}>Conversations powered by AI</p>
      </div>
    </div>
  );
};

export default Main;
