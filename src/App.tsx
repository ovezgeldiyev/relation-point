import { Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import Dashboard from "./dashboard/dashboard";
import "./assets/css/main.scss";
import { Sidebar } from "./components/sidebar";
import { ProfileMenu } from "./components/profile-menu/profile-menu";
import { AnimatePresence } from "framer-motion";
import { Discover } from "./components/discover";
import classNames from "classnames";
import { Modal } from "./components/modal";
import { Menu } from "./components/menu";
import useMobile from "./hooks/useMobile";

function App() {
  const isMobile = useMobile(540);
  const [menu, setMenu] = useState<boolean>(false);
  const [modal, setModal] = useState<string | null>(null);
  const [sidebarSmall, setSidebarSmall] = useState<boolean>(false);
  const { i18n } = useTranslation();
  useEffect(() => {
    const savedLang = localStorage.getItem("preferredLang");
    if (savedLang) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  return (
    <>
      <Sidebar
        menu={menu}
        setMenu={setMenu}
        sidebarSmall={sidebarSmall}
        setSidebarSmall={setSidebarSmall}
      />
      {isMobile &&  <Menu />}
     
      <ProfileMenu />
      <div className={classNames("main", { big: sidebarSmall })}>
        <Routes>
          <Route
            index
            path="/"
            element={<Dashboard menu={menu} setMenu={setMenu} />}
          />
        </Routes>
      </div>
      <AnimatePresence>
        {modal === "discover" && (
          <Modal setModal={setModal}>
            <Discover setModal={setModal} />
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
