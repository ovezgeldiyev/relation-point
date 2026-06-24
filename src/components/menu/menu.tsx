import { NavLink } from "react-router-dom";
import styles from "./menu.module.scss";
import {
  commentIcon,
  earthIcon,
  familyIcon,
  homeIcon,
  plusIcon,
} from "../../constants/SVG";

const Menu = () => {
  return (
    <div className={styles["menu"]}>
      <div className={styles["menu__row"]}>
        <NavLink to="/" className={styles["menu__link"]}>
          {homeIcon}
          <b>Home</b>
        </NavLink>
        <NavLink to="/families" className={styles["menu__link"]}>
          {familyIcon}
          <b>Families</b>
        </NavLink>
        <NavLink to="/origins" className={styles["menu__link"]}>
          {earthIcon}
          <b>Origins</b>
        </NavLink>
        <NavLink to="/messages" className={styles["menu__link"]}>
          {commentIcon}
          <b>Chat</b>
        </NavLink>
      </div>
      <div className={styles["menu__add"]}>
        <button type="button">{plusIcon}</button>
      </div>
    </div>
  );
};

export { Menu };
