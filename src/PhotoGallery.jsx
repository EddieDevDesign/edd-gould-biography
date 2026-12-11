import { useState, useRef } from "react";
import Avatar from "./Avatar";

const pictures = [
  {
    src: "https://upload.wikimedia.org/wikipedia/en/0/06/Edd_Gould_of_Eddsworld.jpg",
    alt: "Photograph of Edd Gould",
    caption: "Edd Gould",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfun8S_jGBWgst-vAUKbSFZFl4P5hSkjpf1nPw3kDnbA&s=10",
    alt: "Another photograph of Edd Gould",
    caption: "Another photograph of Edd Gould",
  },
];

function PhotoGallery() {
  const [pictureIndex, setPictureIndex] = useState(0);

  function nextPicture() {
    setPictureIndex((current) => (current + 1) % pictures.length);
  }

  function previousPicture() {
    setPictureIndex(
      (current) => (current - 1 + pictures.length) % pictures.length,
    );
  }

  const dialogRef = useRef(null);

  function openLightbox() {
    dialogRef.current?.showModal();
  }

  function closeLightbox() {
    dialogRef.current?.close();
  }

  function handleLightboxKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextPicture();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousPicture();
    }
  }

  return (
    <div className="photo-section">
      <button
        type="button"
        className="photo-open-button"
        onClick={openLightbox}
        aria-label={`Enlarge photograph ${pictureIndex + 1}`}
      >
        <Avatar picture={pictures[pictureIndex].src} />
      </button>

      <p className="photo-caption">{pictures[pictureIndex].caption}</p>

      <div className="photo-navigation">
        <button
          type="button"
          className="picture-button"
          onClick={previousPicture}
        >
          Previous
        </button>

        <span className="picture-counter">
          {pictureIndex + 1} / {pictures.length}
        </span>

        <button type="button" className="picture-button" onClick={nextPicture}>
          Next
        </button>
      </div>

      <div className="photo-thumbnails" aria-label="Choose a photograph">
        {pictures.map((picture, index) => (
          <button
            key={picture.src}
            type="button"
            className={`photo-thumbnail ${
              pictureIndex === index ? "selected" : ""
            }`}
            onClick={() => setPictureIndex(index)}
            aria-label={`Show photograph ${index + 1}: ${picture.caption}`}
            aria-pressed={pictureIndex === index}
          >
            <img src={picture.src} alt="" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="photo-lightbox"
        aria-label="Enlarged photograph viewer"
        onKeyDown={handleLightboxKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeLightbox();
          }
        }}
      >
        <div className="lightbox-content">
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close photograph viewer"
          >
            ×
          </button>

          <img
            src={pictures[pictureIndex].src}
            alt={pictures[pictureIndex].alt}
            className="lightbox-image"
          />

          <p className="lightbox-caption">{pictures[pictureIndex].caption}</p>

          <div className="lightbox-navigation">
            <button type="button" onClick={previousPicture}>
              Previous
            </button>

            <span>
              {pictureIndex + 1} / {pictures.length}
            </span>

            <button type="button" onClick={nextPicture}>
              Next
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default PhotoGallery;
