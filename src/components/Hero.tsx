import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";
import GithubIcon from "./GithubIcon";
import githubIcon from "../assets/github.svg";

export default function Hero() {
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // A cached image may be complete before onLoad can fire.
  useEffect(() => {
    if (imgRef.current?.complete) setPhotoLoaded(true);
  }, []);
  return (
    <header className="hero" id="top">
      <div className="hero-text">
        <h1 className="typewriter">
          Hi, I'm {profile.firstName}
          <span className="typewriter-caret" aria-hidden="true" />
        </h1>
        <p className="role">{profile.role}</p>
        <p className="lede">
          Experienced in <b>Embedded Firmware</b> and <b>Mobile
          Applications</b> development, based in {profile.location}.
        </p>
        <div className="socials">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={social.label}
            >
              {social.icon === githubIcon ? (
                /* Monochrome icon: inlined so it can be painted per theme */
                <GithubIcon className="social-icon" />
              ) : (
                <img src={social.icon} alt={social.label} />
              )}
            </a>
          ))}
        </div>
        <div className="hero-actions">
          <a className="btn" href="mailto:markagan07@gmail.com">
            Get in touch
          </a>
          <a className="btn ghost" href="#experience">
            View my work
          </a>
        </div>
      </div>
      <div className="hero-img">
        <img
          ref={imgRef}
          src={profile.image}
          alt="Portrait of Mark Rey Agan"
          className={photoLoaded ? "loaded" : ""}
          onLoad={() => setPhotoLoaded(true)}
        />
      </div>
    </header>
  );
}
