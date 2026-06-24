import styles from "./sidebar.module.scss";
import type { MouseEvent } from "react";
import classNames from "classnames";
import logoMark from "../../assets/images/logo-mark.svg";
import logoName from "../../assets/images/logo-name.svg";
import logoLight from "../../assets/images/logo-light.svg";

import { NavLink } from "react-router-dom";
import {
  chatIcon,
  chevronBottom,
  closeIcon,
  dotsIcon,
  globeIcon,
  heartIcon,
  mapIcon,
  plusCircle,
  searchIcon,
  windowIcon,
} from "../../constants/SVG";
import { sharedTreesList, sideTreesList } from "../../constants/modul";
import type { ISidebarItem } from "../../constants/interface";
import { Profile } from "../profile";
import useMobile from "../../hooks/useMobile";
const SidebarItem = ({ itemData }: { itemData: ISidebarItem }) => {
  const isMobile = useMobile(540);

  return (
    <a href="#" className={styles["sidebarItem"]}>
      <div
        className={styles["sidebarItem__avatar"]}
        style={{
          backgroundColor: itemData.bg,
          color: itemData.color,
        }}
      >
        <span>{itemData.initials}</span>
        {itemData.avatar && <img src={itemData.avatar} alt="avatar" />}
      </div>
      <div className={styles["sidebarItem__content"]}>
        <h6>{itemData.name}</h6>
        {isMobile && <p>{itemData.members} Members</p>}
      </div>
      {isMobile && (
        <div className={styles["sidebarItem__more"]}>{dotsIcon}</div>
      )}
    </a>
  );
};
const Sidebar = ({
  setMenu,
  menu,
  sidebarSmall,
  setSidebarSmall,
}: {
  setMenu: (value: boolean) => void;
  menu: boolean;
  sidebarSmall: boolean;
  setSidebarSmall: (value: boolean) => void;
}) => {
  const closeFunc = (e: MouseEvent<HTMLDivElement>) => {
    if (e.currentTarget === e.target) setMenu(false);
  };
  const isMobile = useMobile(540);

  return (
    <aside
      className={classNames(styles["sidebar"], {
        [styles.sm]: sidebarSmall,
        [styles.active]: menu,
      })}
      onClick={closeFunc}
    >
      <div className={styles["sidebar__inner"]}>
        {isMobile ? (
          <>
            <div className={styles["sidebar__title"]}>
              <h6>My Families</h6>
              <p>12 Families</p>
            </div>
            <div className={styles["sidebar__inner-grab"]}></div>
          </>
        ) : (
          <div className={styles["sidebar__head"]}>
            <div className={styles["sidebar__logo"]}>
              <div className={styles["sidebar__logo-mark"]}>
                <img src={logoMark} alt="logo" />
              </div>
              <div className={styles["sidebar__logo-name"]}>
                <img className={styles["dark"]} src={logoName} alt="logo" />
                <img className={styles["light"]} src={logoLight} alt="logo" />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarSmall(!sidebarSmall)}
            >
              {windowIcon}
            </button>
          </div>
        )}

        <div className={styles["sidebar__search"]}>
          {searchIcon}
          <input type="text" placeholder="Discover..." />
          <span>/</span>
        </div>
        <div className={styles["sidebar__col"]}>
          {isMobile ? (
            ""
          ) : (
            <div className={styles["sidebar__group"]}>
              <NavLink to="/" className={styles["sidebar__inner-link"]}>
                {plusCircle}
                <p>Add New Tree</p>
              </NavLink>
              <NavLink to="/families" className={styles["sidebar__inner-link"]}>
                {heartIcon}
                <p>Families</p>
              </NavLink>
              <NavLink to="/origins" className={styles["sidebar__inner-link"]}>
                {mapIcon}
                <p>Origins</p>
              </NavLink>
              <NavLink to="/messages" className={styles["sidebar__inner-link"]}>
                {chatIcon}
                <p>Messages</p>
              </NavLink>
              <NavLink
                to="/global-tree"
                className={styles["sidebar__inner-link"]}
              >
                {globeIcon}
                <p>Global Tree</p>
              </NavLink>
            </div>
          )}

          <div className={styles["sidebar__group"]}>
            <h6>
              <span>My</span> Trees
            </h6>
            <div className={styles["sidebar__group-col"]}>
              {sideTreesList.map((item, index) => (
                <SidebarItem itemData={item} key={index} />
              ))}
            </div>
            <button type="button" className={styles["sidebar__more"]}>
              {chevronBottom}
              <b>Show more</b>
            </button>
          </div>
          <div className={styles["sidebar__group"]}>
            <h6>
              Shared <span>Trees</span>{" "}
            </h6>
            <div className={styles["sidebar__group-col"]}>
              {sharedTreesList.map((item, index) => (
                <SidebarItem itemData={item} key={index} />
              ))}
            </div>
            <button type="button" className={styles["sidebar__more"]}>
              {chevronBottom}
              <b>Show more</b>
            </button>
          </div>
        </div>

        {isMobile ? (
          <div className={styles["sidebar__foot"]}>
            <button type="button" onClick={() => setMenu(false)}>
              {closeIcon}
            </button>
          </div>
        ) : (
          <Profile sidebarSmall={sidebarSmall} />
        )}
      </div>
    </aside>
  );
};

export { Sidebar };
