import React from 'react';
import Navbar from './components/Navbar';
import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from "@/components/mode-toggle"

function App() {
  return (
    <div className="min-h-screen">
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Navbar />
      </ThemeProvider>

      </div>
  );
}

export default App;