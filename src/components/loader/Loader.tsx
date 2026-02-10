import React, { useEffect, useState } from "react";
import "./Loader.css";
import { icon } from "../../utils/icon";

const Loader: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 40); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-screen">
      <div className="loader-bg">
        <div className="loader-content">
          <img src={icon.rlogo} alt="Logo" className="loader-logo" />
          
          <div className="progress-wrapper">
            <div className="progress-bar-container">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="progress-text">LOADING... {progress}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;