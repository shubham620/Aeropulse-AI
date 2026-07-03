import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export function UIProvider({ children }) {

  const [reportOpen, setReportOpen] = useState(false);

  const [settingsOpen, setSettingsOpen] = useState(false);

  const [highlightSection, setHighlightSection] = useState("");

  return (

    <UIContext.Provider
      value={{

        reportOpen,
        setReportOpen,

        settingsOpen,
        setSettingsOpen,

        highlightSection,
        setHighlightSection,

      }}
    >

      {children}

    </UIContext.Provider>

  );

}

export const useUI = () => useContext(UIContext);