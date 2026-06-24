import { useEffect, useState } from "react";
import styles from "./profile-menu.module.scss";
import {
  helpIcon,
  logoutIcon,
  moonIcon,
  settingsIcon,
  sunIcon,
  translateIcon,
} from "../../constants/SVG";
import { Link } from "react-router-dom";
import classNames from "classnames";

const ProfileMenu = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);

    if (newTheme) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div className={styles["menu"]}>
      <div className={styles["menu__group"]}>
        <div className={styles["profile"]}>
          <div className={styles["profile__avatar"]}>
            <span>JB</span>
          </div>
          <div className={styles["profile__content"]}>
            <h6>James Brown</h6>
            <p>james@gmail.com</p>
          </div>
        </div>
      </div>

      <div className={styles["menu__group"]}>
        <div className={styles["menu__item"]}>
          {isDarkMode ? sunIcon : moonIcon}
          {isDarkMode ? <p>Light mode</p> : <p>Dark mode</p>}
          <div
            onClick={toggleTheme}
            className={classNames(styles["toggle"], {
              [styles.active]: isDarkMode,
            })}
          >
            <span></span>
          </div>
        </div>
      </div>

      <div className={styles["menu__group"]}>
        <Link to="/settings" className={styles["menu__item"]}>
          {settingsIcon}
          <p>Settings</p>
        </Link>
        <Link to="/settings" className={styles["menu__item"]}>
          {translateIcon}
          <p>Language</p>
        </Link>
        <Link to="/settings" className={styles["menu__item"]}>
          {helpIcon}
          <p>Need help?</p>
        </Link>
      </div>

      <div className={styles["menu__group"]}>
        <Link to="/settings" className={styles["menu__item"]}>
          {logoutIcon}
          <p>Log out</p>
        </Link>
        <div className={styles["menu__terms"]}>
          <p>v.1.5.69 · Terms & Conditions</p>
        </div>
      </div>
    </div>
  );
};

export { ProfileMenu };
