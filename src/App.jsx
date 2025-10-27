import AboutWidget from "./components/AboutWidget";
import GalleryWidget from "./components/GalleryWidget";

export default function App() {
  return (
    <div className="container">
      <div className="widgets">
        <AboutWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}
