import { Link, NavLink, useMatch, useNavigate } from "react-router-dom";
import { User, ShoppingBag } from "lucide-react";
import { navLinks } from "../data";
import {
  InstagramIcon,
  TwitterIcon,
  FacebookIcon,
  WavesLogo,
} from "./Icons";
import "./header.css";

export default function Header() {
  const itemMatch = useMatch("/items/:id");
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo">
          <WavesLogo />
          <span>Aqua Pool</span>
        </Link>

        <div className="socials">
          <a href="#" aria-label="Instagram"><InstagramIcon /></a>
          <a href="#" aria-label="Twitter" className="social-x"><TwitterIcon /></a>
          <a href="#" aria-label="Facebook"><FacebookIcon /></a>
        </div>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Account"><User /></button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Cart"
            onClick={() => navigate("/cart")}
          >
            <ShoppingBag />
          </button>
        </div>
      </div>

      <nav className="header-nav">
        {navLinks.map((link) => {
          if (!link.to) {
            return (
              <a
                key={link.label}
                href={link.href}
                className="nav-link"
                onClick={(event) => event.preventDefault()}
              >
                {link.label}
              </a>
            );
          }

          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive || (link.to === "/catalog" && itemMatch)
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}
