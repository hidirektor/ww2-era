"use client";

import Link from "next/link";
import {useState} from "react";
import SearchBar from "@/components/ui/SearchBar";

const navLinks = [
  {
    label: "Timeline",
    href: "/timeline",
  },
  {
    label: "Events",
    href: "/events",
  },
  {
    label: "Countries",
    href: "/countries",
  },
  {
    label: "People",
    href: "/people",
  },
  {
    label: "Operations",
    href: "/operations",
  },
  {
    label: "Equipment",
    href: "/equipment",
  },
  {
    label: "Sources",
    href: "/sources",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="navbar bg-ww2-surface/90 backdrop-blur-md sticky top-0 z-50 border-b border-ww2-steel/40 px-4 lg:px-8 font-heading">
      <div className="navbar-start">
        <div className="dropdown">
          <label
            tabIndex={0}
            className="btn btn-ghost lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          {isOpen && (
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-ww2-bg-sec rounded-box w-52"
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={() => setIsOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Link href="/" className="btn btn-ghost text-lg lg:text-xl font-bold tracking-wider">
          <span className="text-ww2-olive">WW2</span>
          <span className="text-ww2-text-sec">Archive</span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-0.5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium hover:text-ww2-khaki transition-colors font-body"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end gap-2">
        <SearchBar />
      </div>
    </div>
  );
}

