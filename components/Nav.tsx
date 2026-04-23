"use client";

import { MouseEvent } from "react";

const items = [
  { num: "01", label: "Work", href: "#work" },
  { num: "02", label: "Philosophy", href: "#about" },
  { num: "03", label: "Arsenal", href: "#arsenal" },
  { num: "04", label: "Journal", href: "#journal" },
  { num: "05", label: "Contact", href: "#contact" },
];

export default function Nav() {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="nav">
      <div className="brand">
        <span className="kanji">墨</span>
        <span className="name">Batmagnai Munkhnasan</span>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} onClick={(e) => handleClick(e, item.href)}>
              <span className="num">{item.num}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
