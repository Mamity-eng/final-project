
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [active, setActive] = useState("home");
  const [slider, setSlider] = useState({ left: 0, width: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  const navRef = useRef(null);

  const links = ["home", "jobs", "about", "contact"];

  useEffect(() => {
    const sections = links.map((link) =>
      document.getElementById(link)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const currentLink = navRef.current?.querySelector(
      `[data-link="${active}"]`
    );

    if (currentLink) {
      setSlider({
        left: currentLink.offsetLeft,
        width: currentLink.offsetWidth,
      });
    }
  }, [active, menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="main-header">
      <h3>JobConnect</h3>

      <nav
  className={`nav-links ${menuOpen ? "show-menu" : ""}`}
  ref={navRef}
>
  {links.map((link) => (
    <Link
      key={link}
      to={`#${link}`}
      data-link={link}
      className={active === link ? "active" : ""}
      onClick={(e) => {
        e.preventDefault();

        document.getElementById(link)?.scrollIntoView({
          behavior: "smooth",
        });

        setActive(link);
        closeMenu();
      }}
    >
      {link.charAt(0).toUpperCase() + link.slice(1)}
    </Link>
  ))}

  <span
    className="nav-slider"
    style={{
      left: `${slider.left}px`,
      width: `${slider.width}px`,
    }}
  />
</nav>

      <div className="header-actions">
        <Link to="/register" className="register-btn">
          Register
        </Link>
      </div>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
      </button>
    </header>
  );
}

export default Header;
