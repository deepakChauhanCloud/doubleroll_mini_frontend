import React, { useState, useEffect, useRef } from "react";
import "./RadialProgressBar.css";
import { useSocketContext } from "../../../context/socket/SocketContext";
import { useHomeContext } from "../../../context/HomeConetx";

const RadialProgressBar: React.FC = () => {
  const { roundInfo, gameStatus } = useSocketContext(); // gameStatus extract kiya
  const { timeProgress } = useHomeContext();

  const totalDuration = 15;
  const remainingTime = Number(roundInfo?.time);
  
  // Progress calculation logic
  const [progress, setProgress] = useState<number>(100);
  const startTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Status check: Sirf betting period mein dikhana hai
  // Aapke naye socket logic ke hisaab se status "STARTING" ya "START" hoga
  const isBettingActive = gameStatus === "STARTING" || gameStatus === "START";

  useEffect(() => {
    if (!timeProgress || !isBettingActive || totalDuration <= 0) {
      setProgress(0);
      return;
    }

    const totalMs = totalDuration * 1000;
    const remainingMs = remainingTime * 1000;
    startTimeRef.current = Date.now() - (totalMs - remainingMs);

    const updateProgress = () => {
      if (startTimeRef.current === null) return;
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = Math.max(100 - (elapsed / totalMs) * 100, 0);
      
      setProgress(newProgress);

      if (newProgress > 0 && isBettingActive) {
        animationFrameRef.current = requestAnimationFrame(updateProgress);
      }
    };

    animationFrameRef.current = requestAnimationFrame(updateProgress);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [timeProgress, remainingTime, isBettingActive]);

  // Agar betting active nahi hai toh timer mat dikhao
  if (!isBettingActive) return null;

  return (
    <div 
      className="RadialProgress"
      style={{ ["--progress" as any]: `${progress}%` }}
    >
      <span className="time-text">{remainingTime}</span>
    </div>
  );
};

export default RadialProgressBar;