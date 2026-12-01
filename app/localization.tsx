import { createContext, useContext, useMemo, type ReactNode } from "react";

import {
  localeTag,
  translate,
  translateLiteral,
  type AppLocale,
  type TranslationKey,
  type TranslationValues,
} from "./services/localization";

type LocalizationContextValue = {
  locale: AppLocale;
  languageTag: "sv-SE" | "en-GB";
  t: (key: TranslationKey, values?: TranslationValues) => string;
  text: (value: string) => string;
};

const LocalizationContext = createContext<LocalizationContextValue | null>(
  null,
);

export function LocalizationProvider({
  locale,
  children,
}: {
  locale: AppLocale;
  children: ReactNode;
}) {
  const value = useMemo<LocalizationContextValue>(
    () => ({
      locale,
      languageTag: localeTag(locale),
      t: (key, values) => translate(locale, key, values),
      text: (value) => translateLiteral(locale, value),
    }),
    [locale],
  );
  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
}

export function useLocalization() {
  const value = useContext(LocalizationContext);
  if (!value) {
    throw new Error("useLocalization must be used inside LocalizationProvider");
  }
  return value;
}
