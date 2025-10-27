import { useRef, useState } from "react";

const GalleryWidget = () => {
  const scrollRef = useRef(null);
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  ]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  const addImage = () => {
    const newImage = prompt("Enter image URL:");
    if (newImage) setImages([...images, newImage]);
  };

  return (
    <div className="widget">
      <div className="gallery-header">
        <h3>Gallery</h3>
        <div className="gallery-actions">
          <button onClick={addImage}>+ Add Image</button>
          <button onClick={() => scroll("left")}>←</button>
          <button onClick={() => scroll("right")}>→</button>
        </div>
      </div>
      <div className="gallery" ref={scrollRef}>
        {images.map((src, index) => (
          <img key={index} src={src} alt={`img-${index}`} />
        ))}
      </div>
    </div>
  );
};

export default GalleryWidget;
