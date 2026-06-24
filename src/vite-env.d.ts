/// <reference types="vite/client" />
declare module "@/i18n" {
    const i18n: {
        language: string;
        changeLanguage?: (lng: string) => Promise<void> | void;
        [key: string]: any;
    };
    export default i18n;
}