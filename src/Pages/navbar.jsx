// import { NavLink, Link } from "react-router-dom";
// import { useSelector } from "react-redux";

// export default function Navbar() {
//   const cartItems = useSelector((state) => state.cart.cartItems);

//   const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
//   return (
//     <nav className="navbar navbar-expand-lg custom-navbar fixed-top navbar-light">
//       <div className="container">
//         <NavLink className="navbar-brand logo-box" to="/">
//           <img src="\public\assets\images\marbles-logo.png" alt="SLA Logo" />
//         </NavLink>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navmenu"
//           style={{ backgroundColor: "#e9dfdf" }}
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div
//           className="collapse navbar-collapse justify-content-end"
//           id="navmenu"
//         >
//           <ul className="navbar-nav align-items-lg-center text-center">
//             <NavLink to="/">
//               <a className="nav-link" href="#">
//                 Home
//               </a>
//             </NavLink>

//             <li className="nav-item">
//               <NavLink to="/gallery" className="nav-link">
//                 Gallery
//               </NavLink>

//               <span
//                 className="dropdown-toggle custom-toggle dropdown-logo"
//                 role="button"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               ></span>

//               <div className="dropdown-menu custom-mega-menu shadow">
//                 <div className="dropdown-grid">
//                   <div className="menu-column">
//                     <h6>Marble Icons</h6>
//                     <ul>
//                       <li>
//                         <Link to="/category/Ganesh%20Moorti">
//                           Ganesh Moorti
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Shiva%20Statues">
//                           Shiva Statues
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Radha%20Krishna">
//                           Radha Krishna
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Durga%20Maa">Durga Maa</Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Hanuman%20Ji">
//                           Hanuman Ji
//                         </Link>
//                       </li>
//                     </ul>
//                   </div>

//                   <div className="menu-column">
//                     <h6>Stone Varieties</h6>
//                     <ul>
//                       <li>
//                         <Link to="/category/White%20Marble">
//                           White Marble
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Black%20Granite">
//                           Black Granite
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Sandstone%20Art">
//                           Sandstone Art
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Green%20Marble">
//                           Green Marble
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Pink%20Sandstone">
//                           Pink Sandstone
//                         </Link>
//                       </li>
//                     </ul>
//                   </div>

//                   <div className="menu-column">
//                     <h6>Custom Projects</h6>
//                     <ul>
//                       <li>
//                         <Link to="/category/Temple%20Architecture">
//                           Temple Architecture
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Garden%20Sculptures">
//                           Garden Sculptures
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Wall%20Reliefs">
//                           Wall Reliefs
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Portrait%20Busts">
//                           Portrait Busts
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Fountain%20Designs">
//                           Fountain Designs
//                         </Link>
//                       </li>
//                     </ul>
//                   </div>

//                   <div className="menu-column">
//                     <h6>Art Collections</h6>
//                     <ul>
//                       <li>
//                         <Link to="/category/Modern%20Abstracts">
//                           Modern Abstracts
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Classical%20Indian">
//                           Classical Indian
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Animal%20Figures">
//                           Animal Figures
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Miniature%20Art">
//                           Miniature Art
//                         </Link>
//                       </li>
//                       <li>
//                         <Link to="/category/Decorative%20Items">
//                           Decorative Items
//                         </Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             </li>

//             <li className="nav-item">
//               {/* <a className="nav-link" href="#">
//                 About
//               </a> */}
//                <NavLink to="/about" className="nav-link">
//                 About
//               </NavLink>
//             </li>

//             <li className="nav-item">
//               {/* <a className="nav-link" href="#">
//                 Contact
//               </a> */}
//                <NavLink to="/contact" className="nav-link">
//                 Contact
//               </NavLink>
//             </li>
//             <li className="nav-item">
//               <NavLink to="/cart" className="nav-link position-relative">
//                 Cart
//                 {totalItems > 0 && (
//                   <span className="badge bg-danger ms-1">{totalItems}</span>
//                 )}
//               </NavLink>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }

import { NavLink, Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import marbleLogo from "../assets/images/marbles-logo.png";

export default function Navbar() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState({
    locationKey: location.key,
    open: false,
  });
  const mobileOpen = mobileMenu.locationKey === location.key && mobileMenu.open;

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  return (
    <nav className="navbar navbar-expand-lg custom-navbar fixed-top navbar-light">
      <div className="container">
        <NavLink
          className="navbar-brand logo-box"
          to="/"
          onClick={(e) => {
            if (location.pathname === "/") {
              e.preventDefault();

              window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth",
              });
            }

            setMobileMenu({
              locationKey: location.key,
              open: false,
            });

            setGalleryOpen(false);
          }}
        >
          <img src={marbleLogo} alt="SLA Logo" />
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navmenu"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation"
          onClick={() =>
            setMobileMenu({ locationKey: location.key, open: !mobileOpen })
          }
          style={{ backgroundColor: "#e9dfdf" }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse justify-content-end ${
            mobileOpen ? "show" : ""
          }`}
          id="navmenu"
        >
          <ul className="navbar-nav align-items-lg-center text-center">
            <NavLink to="/" className="nav-link">
              Home
            </NavLink>

            <li className="nav-item dropdown-hover">
              <NavLink
                to="/gallery"
                className="nav-link"
                onClick={(event) => {
                  if (window.matchMedia("(max-width: 991.98px)").matches) {
                    event.preventDefault();
                    setGalleryOpen((open) => !open);
                  } else {
                    setGalleryOpen(false);
                  }
                }}
              >
                Gallery
              </NavLink>

              <div
                id="gallery-categories"
                className={`dropdown-menu custom-mega-menu shadow ${
                  galleryOpen ? "is-open" : ""
                }`}
                onClick={() => setGalleryOpen(false)}
              >
                <Link
                  className="mega-menu-gallery-link"
                  to="/gallery"
                  onClick={() => setGalleryOpen(false)}
                >
                  View full gallery
                </Link>
                <div className="dropdown-grid">
                  <div className="menu-column">
                    <h6>Marble Icons</h6>
                    <ul>
                      <li>
                        <Link to="/category/Ganesh%20Moorti">
                          Ganesh Moorti
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Shiva%20Statues">
                          Shiva Statues
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Radha%20Krishna">
                          Radha Krishna
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Durga%20Maa">Durga Maa</Link>
                      </li>
                      <li>
                        <Link to="/category/Hanuman%20Ji">Hanuman Ji</Link>
                      </li>
                    </ul>
                  </div>

                  <div className="menu-column">
                    <h6>Stone Varieties</h6>
                    <ul>
                      <li>
                        <Link to="/category/White%20Marble">White Marble</Link>
                      </li>
                      <li>
                        <Link to="/category/Black%20Granite">
                          Black Granite
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Sandstone%20Art">
                          Sandstone Art
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Green%20Marble">Green Marble</Link>
                      </li>
                      <li>
                        <Link to="/category/Pink%20Sandstone">
                          Pink Sandstone
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="menu-column">
                    <h6>Custom Projects</h6>
                    <ul>
                      <li>
                        <Link to="/category/Temple%20Architecture">
                          Temple Architecture
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Garden%20Sculptures">
                          Garden Sculptures
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Wall%20Reliefs">Wall Reliefs</Link>
                      </li>
                      <li>
                        <Link to="/category/Portrait%20Busts">
                          Portrait Busts
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Fountain%20Designs">
                          Fountain Designs
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="menu-column">
                    <h6>Art Collections</h6>
                    <ul>
                      <li>
                        <Link to="/category/Modern%20Abstracts">
                          Modern Abstracts
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Classical%20Indian">
                          Classical Indian
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Animal%20Figures">
                          Animal Figures
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Miniature%20Art">
                          Miniature Art
                        </Link>
                      </li>
                      <li>
                        <Link to="/category/Decorative%20Items">
                          Decorative Items
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li className="nav-item">
              {/* <a className="nav-link" href="#">
                About
              </a> */}
              <NavLink to="/about" className="nav-link">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/testimonials" className="nav-link">
                Testimonials
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">
                Contact
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/cart" className="nav-link position-relative">
                Cart
                {totalItems > 0 && (
                  <span className="badge bg-danger ms-1">{totalItems}</span>
                )}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
