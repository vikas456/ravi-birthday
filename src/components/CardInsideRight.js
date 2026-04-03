import React from "react";
import photo from "../assets/ravi.jpg";

/*
  PHOTO PLACEHOLDER
  ─────────────────
  Replace the src below with the path to your photo once you add it to the project.
  e.g. import photo from '../assets/ravi-photo.jpg';
  Then set:  src={photo}

  The image will be displayed with a warm-tone CSS filter to match the card palette.
*/
// import photo from '../assets/YOUR_PHOTO_HERE.jpg';

export default function CardInsideRight() {
  return (
    <div className="card-inside-right">
      <div className="photo-container">
        <img src={photo} alt="Ravi" className="card-photo" />
      </div>

      <p className="card-message">
        Happy birthday.
        <br />
        I hope you have a<br />
        fantastic birthday.
      </p>

      <p className="card-from">from vikoz</p>
    </div>
  );
}
