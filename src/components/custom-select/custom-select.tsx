import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./custom-select.module.scss";
import classNames from "classnames";
import { chevronBottom, chevronSm } from "../../constants/SVG";

type SelectItem = {
  id: string;
  value: string;
};

type Props = {
  title: string;
  list: SelectItem[];
  selected?: SelectItem;
  onChange?: (item: SelectItem) => void;
};

const CustomSelect = ({
  title,
  list,
  selected,
  onChange,
}: Props) => {
  const wrapper = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [currentSelected, setCurrentSelected] = useState<SelectItem>(
    selected || list[0]
  );

  const toggleActive = () => setActive((prev) => !prev);

  const handleSelect = (item: SelectItem) => {
    setCurrentSelected(item);
    onChange?.(item);
    setActive(false);
  };

  useEffect(() => {
    if (selected) {
      setCurrentSelected(selected);
    }
  }, [selected]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapper.current && !wrapper.current.contains(e.target as Node)) {
        setActive(false);
      }
    };

    if (active) {
      window.addEventListener("click", handleClickOutside);
    }

    return () => {
      window.removeEventListener("click", handleClickOutside);
    };
  }, [active]);

  return (
    <div
      ref={wrapper}
      className={classNames(styles["select"], {
        [styles["active"]]: active,
      })}
    >
      <div
        className={styles["select__selected"]}
        onClick={toggleActive}
      >
        <div className={styles["select__label"]}>
          <span className={styles["select__title"]}>
            {title}
          </span>
          <span className={styles["select__value"]}>
            {currentSelected?.value}
          </span>
        </div>

        {chevronSm}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className={styles["select__options"]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
          >
            {list.map((item) => (
              <div
                key={item.id}
                className={styles["select__option"]}
                onClick={() => handleSelect(item)}
              >
                {item.value}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { CustomSelect };
