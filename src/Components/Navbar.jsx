import React from "react"

const Navbar = ({ setCatagory }) => {
  return (
    <>
      <nav
        className="navbar navbar-expand-lg bg-body-tertiary"
        data-bs-theme="dark"
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <span
              className="badge text-bg-secondary fs-
            4"
            >
              News Mag
            </span>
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
            <ul
              className="navbar-nav me-
            auto mb-2 mb-lg-0"
            >
              <li className="nav-item" style={{ cursor: "pointer" }}>
                <div
                  className="nav-link active"
                  aria-current="page"
                  onClick={() => {
                    setCatagory("technology")
                  }}
                >
                  Technology
                </div>
              </li>

              <li className="nav-item" style={{ cursor: "pointer" }}>
                <div
                  className="nav-link active"
                  aria-current="page"
                  onClick={() => {
                    setCatagory("business")
                  }}
                >
                  Business
                </div>
              </li>

              <li className="nav-item" style={{ cursor: "pointer" }}>
                <div
                  className="nav-link active"
                  aria-current="page"
                  onClick={() => {
                    setCatagory("health")
                  }}
                >
                  Health
                </div>
              </li>

              <li className="nav-item" style={{ cursor: "pointer" }}>
                <div
                  className="nav-link active"
                  aria-current="page"
                  onClick={() => {
                    setCatagory("science")
                  }}
                >
                  Science
                </div>
              </li>

              <li className="nav-item" style={{ cursor: "pointer" }}>
                <div
                  className="nav-link active"
                  aria-current="page"
                  onClick={() => {
                    setCatagory("sports")
                  }}
                >
                  Sports
                </div>
              </li>

              <li className="nav-item" style={{ cursor: "pointer" }}>
                <div
                  className="nav-link active"
                  aria-current="page"
                  onClick={() => {
                    setCatagory("entertainment")
                  }}
                >
                  Entertainment
                </div>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Countries
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      Pakistan
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      US
                    </a>
                  </li>

                  <li>
                    <a className="dropdown-item" href="#">
                      Other country
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
            <form className="d-flex" role="search">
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
    </>
  )
}
export default Navbar
