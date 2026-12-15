import { useState, useRef } from "react";
import Avatar from "./Avatar";
import Edd_Gould from "./assets/images/Edd_Gould_of_Eddsworld.jpg";
import EddSelfie2010 from "./assets/images/Edwardgould.jpg";

const pictures = [
  {
    id: "edd-portrait",
    src: Edd_Gould,
    alt: "Edd Gould smiling while wearing glasses",
    caption: "Edd Gould, creator of the animated web series Eddsworld.",
    date: null,
    photographer: null,
    source: "https://en.wikipedia.org/wiki/File:Edd_Gould_of_Eddsworld.jpg",
    license: "",
  },

  {
    id: "edd-selfie-2010",
    src: EddSelfie2010,
    alt: "Edd Gould taking a selfie while wearing a dark hoodie",
    caption: "A selfie of Edd Gould dated 11 August 2010.",
    date: "2010-08-11",
    photographer: null,
    credit:
      "Wikimedia Commons lists Marysnowdog as the author; the description identifies this as a selfie by Edd Gould.",
    source: "https://commons.wikimedia.org/wiki/File:Edwardgould.jpg",
    license: "CC BY-SA 4.0",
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

      <div className="photo-metadata">
        {pictures[pictureIndex].date && (
          <p>
            <strong>Date:</strong>{" "}
            {new Date(
              `${pictures[pictureIndex].date}T00:00:00`,
            ).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        )}

        {pictures[pictureIndex].photographer && (
          <p>
            <strong>Photographer:</strong> {pictures[pictureIndex].photographer}
          </p>
        )}

        {pictures[pictureIndex].credit && (
          <p>
            <strong>Credit:</strong> {pictures[pictureIndex].credit}
          </p>
        )}

        {pictures[pictureIndex].source && (
          <p>
            <a
              href={pictures[pictureIndex].source}
              target="_blank"
              rel="noopener noreferrer"
            >
              View original source
            </a>
          </p>
        )}

        {pictures[pictureIndex].license && (
          <p>
            <strong>License:</strong>{" "}
            {pictures[pictureIndex].license === "CC BY-SA 4.0" ? (
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY-SA 4.0
              </a>
            ) : (
              pictures[pictureIndex].license
            )}
          </p>
        )}
      </div>

      {pictures.length > 1 && (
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

          <button
            type="button"
            className="picture-button"
            onClick={nextPicture}
          >
            Next
          </button>
        </div>
      )}
      <div className="photo-thumbnails" aria-label="Choose a photograph">
        {pictures.map((picture, index) => (
          <button
            key={picture.id}
            type="button"
            className={`photo-thumbnail ${
              pictureIndex === index ? "selected" : ""
            }`}
            onClick={() => setPictureIndex(index)}
            aria-label={`Show photograph ${index + 1}: ${picture.caption}`}
            aria-pressed={pictureIndex === index}
          >
            <img src={picture.src} alt={picture.alt} />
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

          <div className="lightbox-metadata">
            {pictures[pictureIndex].date && (
              <p>Date: {pictures[pictureIndex].date}</p>
            )}

            {pictures[pictureIndex].photographer && (
              <p>Photograph by {pictures[pictureIndex].photographer}</p>
            )}

            {pictures[pictureIndex].source && (
              <a
                href={pictures[pictureIndex].source}
                target="_blank"
                rel="noopener noreferrer"
              >
                View original source
              </a>
            )}

            {pictures[pictureIndex].license && (
              <p>License: {pictures[pictureIndex].license}</p>
            )}
          </div>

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
