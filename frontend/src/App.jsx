import "./App.css";
import SearchControls from "./components/SearchControls";
import SearchSection from "./components/SearchSection";
import FavouritesSection from "./components/FavouritesSection";

function App() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">iTunes Search App</h1>
      <SearchControls />
      <SearchSection />
      <FavouritesSection />
    </div>
  );
}

export default App;
