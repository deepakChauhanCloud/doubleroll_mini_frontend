import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { HomeProvider } from "./context/HomeConetx.tsx";
import { SocketProvider } from "./context/socket/SocketContext.tsx";
import { SoundProvider } from "./context/SoundContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SoundProvider>
      <HomeProvider>
        <SocketProvider>
          <App />
        </SocketProvider>
      </HomeProvider>
    </SoundProvider>
  </StrictMode>
);
