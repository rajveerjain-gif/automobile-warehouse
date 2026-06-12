import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import Contact from "./Contact";
import Products from "./Products";

function App() {
  const [isDark, setDark] = useState(false);

  const themeToggleHandler = () => {
    setDark(isD => !isD);
  };

  return (
    <div className={isDark ? "dark" : "light"}>
      <Header />
      
      <button onClick={themeToggleHandler}>
        Switch to {isDark ? "Light " : "Dark "} Mode
      </button>

      <Home />
      <Products />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;