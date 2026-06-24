import { Header } from "../components/header";
import styles from "./dashboard.module.scss";
import image from "../assets/images/main.webp";
import imageMob from "../assets/images/main-mob.webp";
import {
  fullScreenIcon,
  recordIcon,
  searchIcon,
  zoomInIcon,
  zoomOutIcon,
} from "../constants/SVG";
import { CustomSelect } from "../components/custom-select";
import { ancestorsList, descendantsList } from "../constants/modul";
import useMobile from "../hooks/useMobile";

type Props = {
  menu: boolean;
  setMenu: React.Dispatch<React.SetStateAction<boolean>>;
};

const Dashboard = ({ menu, setMenu }: Props) => {
  const isMobile = useMobile(540);

  return (
    <>
      <div className={styles["dash"]}>
       <Header menu={menu} setMenu={setMenu} />
        <div className={styles["dash__inner"]}>
          <div className={styles["dash__tools"]}>
            <div className={styles["search"]}>
              {searchIcon}
              <input type="search" placeholder="Search in tree..." />
            </div>
            <div className={styles["dash__selects"]}>
              <div className={styles["dash__selects-item"]}>
                <CustomSelect
                  title="Ancestors"
                  list={ancestorsList}
                  selected={ancestorsList[3]}
                />
              </div>
              <div className={styles["dash__selects-item"]}>
                <CustomSelect
                  title="Descendants"
                  list={descendantsList}
                  selected={ancestorsList[3]}
                />
              </div>
            </div>
            <div className={styles["actions"]}>
              <button type="button">{zoomInIcon}</button>
              <button type="button">{zoomOutIcon}</button>
              <button type="button">{fullScreenIcon}</button>
              <button type="button">{recordIcon}</button>
            </div>
          </div>
          <div className={styles["dash__main"]}>
            {isMobile ? (
              <img src={imageMob} alt="tree" />
            ) : (
              <img src={image} alt="tree" />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
