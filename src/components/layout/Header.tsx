"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setDropdownOpen(false);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  // Outside click & Escape handling for dropdown / search
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setSearchOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const id = window.setTimeout(() => searchInputRef.current?.focus(), 80);
      return () => window.clearTimeout(id);
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    if (trimmed) {
      router.push(`/categories?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/categories");
    }
  };

  return (
    <>
      <div className="gala-note w-full bg-[var(--accent)] text-[#FAF7F2] text-center py-2 px-4">
        <p className="text-[11px] tracking-[0.22em] uppercase font-normal">
          {siteConfig.announcement}
        </p>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-colors duration-300",
          isScrolled
            ? "bg-[#FAF7F2]/96 backdrop-blur-sm border-b border-[var(--border)]"
            : "bg-[#FAF7F2] border-b border-transparent"
        )}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-3 items-center h-[72px] md:h-[82px]">
            {/* Left zone */}
            <div className="flex items-center justify-start">
              {/* Mobile hamburger */}
              <button
                ref={menuTriggerRef}
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden -ml-2 inline-flex h-11 w-11 items-center justify-center text-[var(--foreground)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <Menu size={22} strokeWidth={1.4} />
              </button>

              {/* Desktop left links */}
              <nav aria-label="Primary left navigation" className="hidden lg:flex items-center gap-9">
                <Link
                  href="/"
                  onClick={closeMenus}
                  className={cn(
                    "editorial-link text-[13px] tracking-[0.14em] uppercase font-normal py-2 transition-colors",
                    pathname === "/"
                      ? "text-[var(--accent)]"
                      : "text-[var(--foreground)] hover:text-[var(--accent)]"
                  )}
                >
                  Home
                </Link>

                <div
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDropdownOpen((v) => !v)}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[13px] tracking-[0.14em] uppercase font-normal py-2 transition-colors cursor-pointer",
                      pathname.startsWith("/categories")
                        ? "text-[var(--accent)]"
                        : "text-[var(--foreground)] hover:text-[var(--accent)]"
                    )}
                  >
                    <span>Categories</span>
                    <ChevronDown
                      size={13}
                      strokeWidth={1.5}
                      className={cn(
                        "transition-transform duration-200",
                        dropdownOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full pt-2 w-56 z-50"
                      >
                        <div className="bg-[var(--surface)] border border-[var(--border)] py-3 px-1">
                          {siteConfig.categoryDropdown.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              role="menuitem"
                              onClick={() => {
                                setDropdownOpen(false);
                                trackEvent("category_select", {
                                  category: item.label,
                                  source: "header_dropdown",
                                });
                              }}
                              className="block px-5 py-2.5 text-[12px] tracking-[0.16em] uppercase text-[var(--foreground)] hover:text-[var(--accent)] hover:bg-[#FAF7F2] transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </nav>
            </div>

            {/* Center logo */}
            <div className="flex items-center justify-center">
              <Link
                href="/"
                onClick={closeMenus}
                aria-label="Babi's Fashion Home"
                className="inline-flex items-center justify-center py-1 transition-opacity duration-200 hover:opacity-80"
              >
                <Image
                  src="/images/brand/new_light_logo.png"
                  alt="Babi's Fashion"
                  width={434}
                  height={145}
                  priority
                  className="h-[40px] w-auto md:h-[50px] object-contain"
                />
              </Link>
            </div>

            {/* Right zone */}
            <div className="flex items-center justify-end gap-4 lg:gap-9">
              <nav aria-label="Primary right navigation" className="hidden lg:flex items-center gap-9">
                <Link
                  href="/about"
                  onClick={closeMenus}
                  className={cn(
                    "editorial-link text-[13px] tracking-[0.14em] uppercase font-normal py-2 transition-colors",
                    pathname === "/about"
                      ? "text-[var(--accent)]"
                      : "text-[var(--foreground)] hover:text-[var(--accent)]"
                  )}
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  onClick={closeMenus}
                  className={cn(
                    "editorial-link text-[13px] tracking-[0.14em] uppercase font-normal py-2 transition-colors",
                    pathname === "/contact"
                      ? "text-[var(--accent)]"
                      : "text-[var(--foreground)] hover:text-[var(--accent)]"
                  )}
                >
                  Contact
                </Link>
              </nav>

              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label={searchOpen ? "Close search" : "Search catalogue"}
                aria-expanded={searchOpen}
                className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-[var(--foreground)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {searchOpen ? <X size={19} strokeWidth={1.5} /> : <Search size={19} strokeWidth={1.45} />}
              </button>
            </div>
          </div>
        </div>

        {/* Inline editorial search drawer */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="editorial-container py-5">
                <form
                  onSubmit={handleSearchSubmit}
                  role="search"
                  className="mx-auto flex max-w-2xl items-center gap-3 border-b border-[var(--foreground)]/30 pb-2 focus-within:border-[var(--foreground)] transition-colors"
                >
                  <Search size={18} strokeWidth={1.4} className="shrink-0 text-[var(--muted)]" />
                  <label htmlFor="header-search-input" className="sr-only">
                    Search products
                  </label>
                  <input
                    ref={searchInputRef}
                    id="header-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search sarees, blazers, silk dresses..."
                    className="w-full bg-transparent text-[15px] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none py-1.5"
                  />
                  <button
                    type="submit"
                    className="shrink-0 text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)] hover:text-[var(--accent)] transition-colors px-2 py-2 cursor-pointer"
                  >
                    Search
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={menuTriggerRef}
      />
    </>
  );
}
