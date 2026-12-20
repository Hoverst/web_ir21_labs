import {
  YoutubeIcon,
  TwitterIcon,
  InstagramIcon,
  FacebookIcon,
  WavesLogo,
} from "./Icons";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="/" className="logo">
          <WavesLogo />
          <span>Aqua Pool</span>
        </a>

        <p className="footer-text">
          Aqua Pool is a shop of pools and water-care equipment. We help you
          choose the right pool, filter and accessories for a clean and safe
          summer at home.
        </p>

        <hr />

        <div className="footer-socials">
          <a href="#" aria-label="YouTube"><YoutubeIcon /></a>
          <a href="#" aria-label="Twitter"><TwitterIcon /></a>
          <a href="#" aria-label="Instagram"><InstagramIcon /></a>
          <a href="#" aria-label="Facebook"><FacebookIcon /></a>
        </div>

        <hr />

        <small>© {new Date().getFullYear()} Aqua Pool. All rights reserved.</small>
      </div>
    </footer>
  );
}
