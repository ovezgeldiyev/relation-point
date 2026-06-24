import { Link } from "react-router-dom";
import styles from "./header.module.scss";
import {
  burgerIcon,
  dotsIcon,
  globeIcon,
  notifIcon,
  plusIcon,
  shareIcon,
  uploadIcon,
  userIcon,
} from "../../constants/SVG";
import useMobile from "../../hooks/useMobile";

const Header = ({
  setMenu,
  menu,
}: {
  setMenu: (value: boolean) => void;
  menu: boolean;
}) => {
  const isMobile = useMobile(1024);

  return (
    <header className={styles["header"]}>
      {isMobile && (
        <div className={styles["burger"]} onClick={() => setMenu(!menu)}>
          {burgerIcon}
        </div>
      )}

      <div className={styles["headerInfo"]}>
        {isMobile && (
          <div className={styles["headerInfo__avatar"]}>
            <span>AT</span>
          </div>
        )}
        <div className={styles["headerInfo__content"]}>
          <div className={styles["breadcrumb"]}>
            {isMobile ? (
              ""
            ) : (
              <>
                <Link to="/">My Trees</Link>
                <span>/</span>
              </>
            )}

            <h6>Asfoor Tree</h6>
          </div>
          <div className={styles["headerInfo__status"]}>
            {globeIcon}
            <span>Public</span>
          </div>
          <div className={styles["headerInfo__members"]}>14 Members</div>
        </div>
        <div className={styles["headerInfo__actions"]}>
          <button type="button">{uploadIcon}</button>
          <button type="button">{notifIcon}</button>
        </div>
      </div>

      {isMobile ? (
        <button type="button" className={styles["account"]}>
          {userIcon}
        </button>
      ) : (
        <div className={styles["actions"]}>
          <button type="button" className={styles["actions__button"]}>
            {notifIcon}
          </button>
          <button type="button" className={styles["actions__share"]}>
            {shareIcon}
            Share Tree
          </button>

          <button type="button" className={styles["actions__add"]}>
            {plusIcon}
          </button>
          <button type="button" className={styles["actions__button"]}>
            {dotsIcon}
          </button>
        </div>
      )}
    </header>
  );
};

export { Header };
