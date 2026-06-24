import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import br from "./locales/br.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    br: { translation: br },
  },
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
