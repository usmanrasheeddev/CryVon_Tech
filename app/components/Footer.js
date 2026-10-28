import Link from "next/link";
import Brand from "./Brand";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Brand />
          <p>
            Thoughtful technology.
            <br />
            Made for your next chapter.
          </p>
          <span className="location-dot">
            Based in Gujranwala. Working worldwide.
          </span>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/services">Services</Link>
          <Link href="/projects">Selected work</Link>
          <Link href="/team">Our studio</Link>
          <Link href="/tech">Technologies</Link>
        </div>
        <div>
          <h3>More from CryVon</h3>
          <Link href="/online-coaching">Online coaching</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Start a project</Link>
          <a
            href="https://www.linkedin.com/company/cryvontech/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
        <div>
          <h3>Have something in mind?</h3>
          <a href="mailto:cryvoncontact@gmail.com">cryvoncontact@gmail.com</a>
          <a href="tel:+923044993095">+92 304 4993095</a>
          <a
            href="https://wa.me/923044993095"
            target="_blank"
            rel="noreferrer"
            data-track="whatsapp_click"
          >
            Discuss on WhatsApp ↗
          </a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} CryVon Tech</span>
        <span>Built with care. Built to last.</span>
      </div>
    </footer>
  );
}
