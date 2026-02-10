import React, { createContext, useState, useEffect } from "react";
import type { ReactNode, Dispatch, SetStateAction } from "react";

import {
  playSound,
  pauseSound,
  playBgMusic,
  pauseBgMusic,
} from "../utils/gameSetting";

interface SoundContextType {
  sound: boolean;
  setSound: Dispatch<SetStateAction<boolean>>;
}

export const SoundContext = createContext<SoundContextType>({
  sound: true,
  setSound: () => {},
});

interface SoundProviderProps {
  children: ReactNode;
}

export const SoundProvider: React.FC<SoundProviderProps> = ({ children }) => {
  const [sound, setSound] = useState<boolean>(true);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        setSound(false);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (sound) {
      playSound();
      playBgMusic();
    } else {
      pauseSound();
      pauseBgMusic();
    }
  }, [sound]);

  return (
    <SoundContext.Provider value={{ sound, setSound }}>
      {children}
    </SoundContext.Provider>
  );
};
