import { useEffect, useState } from "react"
import NewsItems from "./NewsItems"

const NewsBorad = ({ catagory }) => {
  const [articals, setArticals] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${catagory}&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (data.status !== "ok") {
          throw new Error(data.message || "Failed to load news")
        }
        setArticals(data.articles ?? [])
        setError(null)
      })
      .catch((e) => {
        setArticals([])
        setError(e.message)
      })
  }, [catagory])

  return (
    <div className="container-fluid px-3">
      <h1 className="text-center my-3">
        Latest <span className="badge text-bg-secondary bg-danger">News</span>
      </h1>
      {error && <p className="text-center text-danger">{error}</p>}
      <div className="row g-3">
        {articals.map((news, index) => (
          <NewsItems
            key={index}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
          />
        ))}
      </div>
    </div>
  )
}

export default NewsBorad
