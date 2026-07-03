import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";

import { UIProvider } from "./context/UIContext";
import { SearchProvider } from "./context/SearchContext";
import { NotificationProvider } from "./context/NotificationContext";
import { EventProvider } from "./context/EventContext";
import { DemoProvider } from "./context/DemoContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>

    <UIProvider>

      <SearchProvider>

        <NotificationProvider>

          <DemoProvider>

            <EventProvider>

              <App />

            </EventProvider>

          </DemoProvider>

        </NotificationProvider>

      </SearchProvider>

    </UIProvider>

  </StrictMode>
);