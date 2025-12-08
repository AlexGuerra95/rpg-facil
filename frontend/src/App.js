import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { GameProvider } from "./contexts/GameContext";
import { Toaster } from "./components/ui/sonner";
import Lobby from "./pages/Lobby";
import CreateCharacter from "./pages/CreateCharacter";
import CharacterList from "./pages/CharacterList";
import GameRoom from "./pages/GameRoom";

function App() {
  return (
    <AuthProvider>
      <GameProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Lobby />} />
            <Route path="/character/:id" element={<CreateCharacter />} />
            <Route path="/character/load" element={<CharacterList />} />
            <Route path="/game" element={<GameRoom />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" theme="dark" />
      </GameProvider>
    </AuthProvider>
  );
}

export default App;
