import React from "react"
import { useEffect } from "react"
import { useState } from "react"
import NewsItems from "./NewsItems"

const NewsBorad = ({ catagory }) => {
  const [articals, setArticals] = useState([])
  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${catagory}&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
    fetch(url)
      .then((response) => response.json())
      .then((data) => setArticals(data.articles))
  }, [catagory])

  return (
    <div>
      <h1 className="text-center">
        Latest <span className="badge text-bg-secondary bg-danger">News</span>
      </h1>
      {articals.map((news, index) => {
        return (
          <NewsItems
            key={index}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
          />
        )
      })}
    </div>
  )
}

export default NewsBorad
