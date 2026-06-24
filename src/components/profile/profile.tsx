import styles from "./profile.module.scss";
import user from "../../assets/images/user.svg";
import { chevronSm } from "../../constants/SVG";
import classNames from "classnames";

const Profile = ({ sidebarSmall }: { sidebarSmall: boolean }) => {
  return (
    <div
      className={classNames(styles["profile"], {
        [styles.sm]: sidebarSmall,
      })}
    >
      <div className={styles["profile__avatar"]}>
        <img src={user} alt="user" />
      </div>
      <div className={styles["profile__content"]}>
        <h6>James Brown</h6>
        <p>james@gmail.com</p>
      </div>
      <div className={styles["profile__icon"]}>{chevronSm}</div>
    </div>
  );
};
export { Profile };
