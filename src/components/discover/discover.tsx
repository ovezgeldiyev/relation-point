import styles from "./discover.module.scss";
import {
  arrowBottom,
  arrowCurved,
  arrowTop,
  closeIcon,
  dotsIcon,
  eyeIcon,
  filterIcon,
  plusIcon,
  searchLight,
} from "../../constants/SVG";
import { discoverList, suggestionList } from "../../constants/modul";
import type { IDiscoverItem, ISuggestionItem } from "../../constants/interface";
import { Link } from "react-router-dom";
import useMobile from "../../hooks/useMobile";
const SuggestionTag = ({ itemData }: { itemData: ISuggestionItem }) => {
  return (
    <div className={styles["suggestionTag"]}>
      {itemData.text}
      <button type="button">{closeIcon}</button>
    </div>
  );
};
interface DiscoverProps {
  setModal: React.Dispatch<React.SetStateAction<string | null>>;
}
const DiscoverItem = ({ itemData }: { itemData: IDiscoverItem }) => {
  return (
    <div className={styles["discoverItem"]}>
      <div className={styles["discoverItem__profile"]}>
        <div
          className={styles["discoverItem__avatar"]}
          style={{
            backgroundColor: itemData.bg,
            color: itemData.color,
          }}
        >
          <span>{itemData.initials}</span>
          {itemData.avatar && <img src={itemData.avatar} alt="avatar" />}
        </div>
        <div className={styles["discoverItem__content"]}>
          <h6>{itemData.name}</h6>
          <p>{itemData.trees} Trees Found</p>
        </div>
      </div>
      <Link to={itemData.link} className={styles["discoverItem__button"]}>
        {eyeIcon}
        View
      </Link>
    </div>
  );
};
const Discover = ({ setModal }: DiscoverProps) => {
  const isMobile = useMobile(540);
  return (
    <div className={styles["discover"]}>
      {isMobile && (
        <div className={styles["discover__title"]}>
          <h6>Discover</h6>
          <p>What are you looking for?</p>
        </div>
      )}

      <div className={styles["search"]}>
        <div className={styles["search__icon"]}>{searchLight}</div>
        <div className={styles["search__input"]}>
          <input type="search" placeholder="John|" />
        </div>
        <div className={styles["search__actions"]}>
          <button type="button" className={styles["search__filter"]}>
            {filterIcon}
          </button>
          <button
            type="button"
            className={styles["search__close"]}
            onClick={() => setModal(null)}
          >
            {closeIcon}
          </button>
        </div>
      </div>
      {isMobile ? (
        ""
      ) : (
        <div className={styles["suggestion"]}>
          <p>What are you looking for?</p>
          <div className={styles["suggestion__row"]}>
            {suggestionList.map((item, index) => (
              <SuggestionTag itemData={item} key={index} />
            ))}
          </div>
        </div>
      )}

      <div className={styles["results"]}>
        <div className={styles["results__top"]}>
          <p>
            Results (<span>4</span>)
          </p>
          {isMobile ? "" : <button type="button">See All</button>}
        </div>
        <div className={styles["results__col"]}>
          {discoverList.map((item, index) => (
            <DiscoverItem itemData={item} key={index} />
          ))}
        </div>
      </div>
      {isMobile ? (
        <div className={styles["discoverTabs"]}>
          <button
            type="button"
            className={styles["discoverTabs__button"]}
            onClick={() => setModal(null)}
          >
            {closeIcon}
          </button>
          <button type="button" className={styles["discoverTabs__add"]}>
            {plusIcon}
            <b>Add New Tree</b>
          </button>
          <button type="button" className={styles["discoverTabs__button"]}>
            {dotsIcon}
          </button>
        </div>
      ) : (
        <div className={styles["discoverFoot"]}>
          <div className={styles["discoverFoot__item"]}>
            <button type="button">{arrowTop}</button>
            <button type="button">{arrowBottom}</button>
            <p>Navigate</p>
          </div>
          <div className={styles["discoverFoot__item"]}>
            <button type="button">{arrowCurved}</button>
            <p>Select</p>
          </div>
          <div className={styles["discoverFoot__text"]}>
            <p>Not what you’re looking for? Try the</p>
            <Link to="#">Help Center</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export { Discover };
