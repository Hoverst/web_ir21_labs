import { Search, User, ShoppingBag} from "lucide-react";
import { navLinks } from "../data";
import {
  InstagramIcon,
  TwitterIcon,
  FacebookIcon,
  WavesLogo,
} from "./Icons";
import "./header.css";

export default function Header() {

  return (
    <header className="header">
      <div className="header-top">

        <a href="/" className="logo">
          <WavesLogo />
          <span>Aqua Pool</span>
        </a>

        <div className="socials">
          <a href="#" aria-label="Instagram"><InstagramIcon /></a>
          <a href="#" aria-label="Twitter" className="social-x"><TwitterIcon /></a>
          <a href="#" aria-label="Facebook"><FacebookIcon /></a>
        </div>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search"><Search /></button>
          <button className="icon-btn" aria-label="Account"><User /></button>
          <button className="icon-btn" aria-label="Cart"><ShoppingBag /></button>
        </div>
      </div>

      <nav className="header-nav">
        {navLinks.map(({ href, label }) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
