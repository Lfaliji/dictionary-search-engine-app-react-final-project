import React from "react";
import "./Images.css";

export default function Images(props) {
  if (props.images) {
    return (
      <section className="Images">
        <p>Images related to “{props.data}”</p>
        <div className="row">
          {props.images.map(function (image, index) {
            return (
              <div key={index} className="col-4">
                {" "}
                <a
                  href={image.largeImageURL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={image.webformatURL} className="img-fluid" />
                </a>
              </div>
            );
          })}
        </div>
      </section>
    );
  } else {
    return null;
  }
}
