import { motion } from "framer-motion";
import ReactDom from "react-dom";
import styles from "./modal.module.scss";
import type { ReactNode } from "react";
interface ModalProps {
  setModal: (modal: any) => void;
  children?: ReactNode;
}

const Modal = ({ setModal, children }: ModalProps) => {
  const closeFunc = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.currentTarget === e.target) setModal(null);
  };

  const portalTarget = document.getElementById("popups");
  if (!portalTarget) {
    console.error("No element with ID 'popups' found in the DOM.");
    return null;
  }

  return ReactDom.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["modal"]}
      onClick={closeFunc}
    >
      <motion.div
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ opacity: 0, x: 0 }}
        className={styles["modal__inner"]}
      >
        <div className={styles["modal__inner-grab"]}>
        </div>
        {children ?? "No content available"}
      </motion.div>
    </motion.div>,
    portalTarget,
  );
};

export { Modal };
