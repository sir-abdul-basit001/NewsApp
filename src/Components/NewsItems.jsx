import React from "react"
import Default from "../assets/Default.jpg"

const NewsItems = ({ title, description, src, url }) => {
  return (
    <div
      style={{
        backgroundColor: "black",
        color: "white",
        maxWidth: "30%",
        margin: "4px",
        display: "inline-block",
        padding: "3px",
        borderRadius: "16px",
        border: "2px solid red",
      }}
    >
      <img
        src={src ? src : Default}
        className="card-img-top"
        alt="..."
        onError={(e) => {
          e.currentTarget.src = Default
        }}
        style={{
          borderRadius: "12px",
          height: "200px",
          width: "360px",
        }}
      />

      <div
        className="card-body"
        style={{
          height: "200px",

          padding: "6px",
        }}
      >
        <h5 className="card-title">{title?.slice(0, 50)}</h5>
        <p className="card-text">
          {description
            ? description.slice(0, 90)
            : "Please Visit the whole news"}
        </p>
        <a href={url} className="btn btn-primary">
          Read More
        </a>
      </div>
    </div>
  )
}

export default NewsItems
