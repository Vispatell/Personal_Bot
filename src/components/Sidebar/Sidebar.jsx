import React, { Activity, useContext, useState } from "react";
import styles from "./Sidebar.module.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/context";

const Sidebar = () => {
  const [expandMenu, setExpandMenu] = useState(false);
  const { onSent, setRecentPrompt, prevPrompts, newChat } = useContext(Context);

  const sentPrompt = (prompt) => {
    setRecentPrompt(prompt);
    onSent(prompt);
  };

  return (
    <div className={styles.sidebar}>
      {/* Top of Sidebar */}
      <div className="top">
        <img
          onClick={() => setExpandMenu((prev) => !prev)}
          className={styles.menu}
          src={assets.menu_icon}
          alt=""
        />
        <div onClick={() => newChat()} className={styles.newChat}>
          <img src={assets.plus_icon} alt="" />
          {expandMenu ? <p>New Chat</p> : null}
        </div>
        {expandMenu ? (
          <div className={styles.recent}>
            <p className={styles.recentTitle}>Recent</p>
            {prevPrompts.length == 0 ? (
              <p style={{ opacity: "50%" }}>No chats yet</p>
            ) : (
              prevPrompts.map((prompt) => (
                <div
                  onClick={() => sentPrompt(prompt)}
                  className={styles.recentEntry}
                >
                  <img src={assets.message_icon} alt="" />
                  <p>{prompt.slice(0, 18)}...</p>
                </div>
              ))
            )}
          </div>
        ) : null}
      </div>

      {/* Bottom of Sidebar */}
      <div className={styles.bottom}>
        <div className={[styles.bottomItem, styles.recentEntry].join(" ")}>
          <img src={assets.question_icon} alt="" />
          {expandMenu ? <p>Help</p> : null}
        </div>
        <div className={[styles.bottomItem, styles.recentEntry].join(" ")}>
          <img src={assets.history_icon} alt="" />
          {expandMenu ? <p>Activity</p> : null}
        </div>
        <div className={[styles.bottomItem, styles.recentEntry].join(" ")}>
          <img src={assets.setting_icon} alt="" />
          {expandMenu ? <p>Setting</p> : null}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
