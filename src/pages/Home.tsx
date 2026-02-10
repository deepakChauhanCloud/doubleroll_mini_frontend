import React from "react";
import { useSocketContext } from "../context/socket/SocketContext";
import Loader from "../components/loader/Loader";
import Header from "../components/header/Header";
import Game from "../components/game/Game";

const Home: React.FC = () => {
  const { socketConnected } = useSocketContext();
  if (!socketConnected) {
    return <Loader />;
  }

  return (
    <>
      <div className="main-container">
        <div className="game-inner-body">
          <div className="game-body">
            <Header />
            <Game />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
