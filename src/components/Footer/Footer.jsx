import React from "react";
import s from "./Footer.module.css";
import { LiaLaptopCodeSolid } from "react-icons/lia";

function Footer() {
  return (
    <footer className={s.footerContainer}>
      <div className={s.footerContent}>
        <span>© 2025 Job Finder. All rights reserved.</span>
        <span className={s.developer}>
          Developed by
          <span className={s.devLink}>
            <a
              href="https://github.com/LokeshThota-Git"
              target="_blank"
              rel="noreferrer"
            >
              Lokesh Thota
            </a>
            <LiaLaptopCodeSolid className={s.icon} />
          </span>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
