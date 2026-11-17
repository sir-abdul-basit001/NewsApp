const COUNTRIES = [
  { code: "pk", name: "Pakistan" },
  { code: "us", name: "United States" },
  { code: "gb", name: "United Kingdom" },
  { code: "in", name: "India" },
  { code: "ae", name: "UAE" },
  { code: "sa", name: "Saudi Arabia" },
  { code: "ca", name: "Canada" },
  { code: "au", name: "Australia" },
  { code: "de", name: "Germany" },
  { code: "fr", name: "France" },
  { code: "tr", name: "Turkey" },
  { code: "cn", name: "China" },
  { code: "jp", name: "Japan" },
]

const CATEGORIES = [
  { id: "technology", label: "Technology" },
  { id: "business", label: "Business" },
  { id: "health", label: "Health" },
  { id: "science", label: "Science" },
  { id: "sports", label: "Sports" },
  { id: "entertainment", label: "Entertainment" },
]

const Navbar = ({ setCatagory, country, setCountry }) => {
  return (
    <nav
      className="navbar navbar-expand-lg bg-body-tertiary"
      data-bs-theme="dark"
    >
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <span className="badge text-bg-secondary fs-4">News Mag</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {CATEGORIES.map((c) => (
              <li key={c.id} className="nav-item" style={{ cursor: "pointer" }}>
                <div
                  className="nav-link active"
                  onClick={() => setCatagory(c.id)}
                >
                  {c.label}
                </div>
              </li>
            ))}

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {COUNTRIES.find((c) => c.code === country)?.name ?? "Countries"}
              </a>
              <ul className="dropdown-menu">
                {COUNTRIES.map((c) => (
                  <li key={c.code}>
                    <a
                      className={`dropdown-item ${c.code === country ? "active" : ""}`}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        setCountry(c.code)
                      }}
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          <form
            className="d-flex"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
