// --- SOLUÇÃO NUCLEAR PARA O RESIZEOBSERVER ---
// Isso reescreve a lógica do navegador para evitar o erro de loop em menus/listas.
const OriginalResizeObserver = window.ResizeObserver;

window.ResizeObserver = class ResizeObserver extends OriginalResizeObserver {
  constructor(callback) {
    super((entries, observer) => {
      // Envolve o callback em requestAnimationFrame para adiar a execução
      // Isso quebra o ciclo síncrono que causa o erro "loop limit exceeded"
      window.requestAnimationFrame(() => {
        if (!Array.isArray(entries) || !entries.length) return;
        callback(entries, observer);
      });
    });
  }
};

// Filtro adicional para limpar o console (Terminal)
const originalError = console.error;
console.error = (...args) => {
  if (
    typeof args[0] === 'string' && 
    (args[0].includes('ResizeObserver loop') || args[0].includes('undelivered notifications'))
  ) {
    return;
  }
  originalError.call(console, ...args);
};
// ----------------------------------------------

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; // Ajuste o caminho se necessário (ex: "@/index.css")
import App from "./App"; // Ajuste o caminho se necessário (ex: "@/App")
import { Toaster } from 'sonner'; // Essencial para os avisos aparecerem
import { Analytics } from '@vercel/analytics/react'; // Analytics da Vercel

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    <Toaster position="top-center" richColors theme="dark" />
    <Analytics />
  </React.StrictMode>,
);