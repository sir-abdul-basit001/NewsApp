import { useEffect, useState } from "react"
import NewsItems from "./NewsItems"

const NewsBorad = ({ catagory, country }) => {
  const [articals, setArticals] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    const fetchNews = async () => {
      const API_KEY = import.meta.env.VITE_NEWS_API_KEY

      if (!API_KEY) {
        setError("News API key is missing. Check your environment variables.")
        setArticals([])
        return
      }

      setLoading(true)
      setError("")
      setArticals([])

      try {
        const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${catagory}&apiKey=${API_KEY}`

        const response = await fetch(url, {
          signal: controller.signal,
        })

        const data = await response.json()

        if (!response.ok || data.status !== "ok") {
          throw new Error(data.message || `News API error: ${response.status}`)
        }

        setArticals(Array.isArray(data.articles) ? data.articles : [])
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to fetch news.")
          setArticals([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchNews()

    return () => controller.abort()
  }, [catagory, country])

  return (
    <div className="container-fluid px-3">
      <h1 className="text-center my-4">
        Latest <span className="badge text-bg-secondary bg-danger">News</span>
      </h1>

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-danger" role="status" />
          <p className="mt-2">Loading latest news...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger text-center mx-auto">
          <h5>Unable to load news</h5>
          <p className="mb-0">{error}</p>
        </div>
      )}

      {!loading && !error && articals.length === 0 && (
        <div className="alert alert-warning text-center">
          No news articles found for this category.
        </div>
      )}

      <div className="row g-3">
        {articals.map((news, index) => (
          <NewsItems
            key={news.url || index}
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
