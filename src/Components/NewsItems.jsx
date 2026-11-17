import Default from "../assets/Default.jpg"

const NewsItems = ({ title, description, src, url }) => {
  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3">
      <div
        className="card h-100 bg-black text-white border-danger border-2"
        style={{ borderRadius: "16px" }}
      >
        <img
          src={src || Default}
          alt={title || "news"}
          className="card-img-top"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.onerror = null // prevents a possible error loop
            e.currentTarget.src = Default
          }}
          style={{
            height: "200px",
            objectFit: "cover",
            borderRadius: "14px 14px 0 0",
          }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title?.slice(0, 60)}</h5>
          <p className="card-text">
            {description
              ? description.slice(0, 90)
              : "Please visit the whole news"}
          </p>
          <a
            href={url}
            className="btn btn-primary mt-auto"
            target="_blank"
            rel="noreferrer"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  )
}

export default NewsItems
