"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { t } from "@/lib/i18n";

export interface NavService {
  slug: string;
  name: string;
}

interface Props {
  logo: ReactNode;
  services: NavService[];
  showInsights: boolean;
}

export function SiteHeader({ logo, services, showInsights }: Props) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const subRef = useRef<HTMLLIElement>(null);
  const subId = useId();
  const menuId = useId();

  const items = [
    { href: "/", label: t.nav.home },
    { href: "/projets", label: t.nav.projects },
    { href: "/expertises", label: t.nav.services, sub: true },
    { href: "/le-lab", label: t.nav.lab },
    { href: "/agence", label: t.nav.agency },
    ...(showInsights ? [{ href: "/insights", label: t.nav.insights }] : []),
    { href: "/contact", label: t.nav.contact },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  // Close menus on navigation (adjust state during render on pathname change).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setSubOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Desktop submenu: close on outside click / Escape.
  useEffect(() => {
    if (!subOpen) return;
    const onDown = (e: PointerEvent) => {
      if (subRef.current && !subRef.current.contains(e.target as Node)) setSubOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubOpen(false);
        subRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [subOpen]);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Mobile dialog: focus trap, Escape, scroll lock.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])") ?? []).filter((el) => el.offsetParent !== null);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const mq = window.matchMedia("(min-width: 1100px)");
    const onMq = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo" aria-label="JadLabs — accueil">
          {logo}<span className="site-wordmark" aria-hidden="true">JadLabs<span>.</span><small>CREATIVE & DIGITAL</small></span>
        </Link>

        <nav className="site-nav" aria-label={t.nav.main}>
          <ul className="site-nav__list">
            {items.filter((item) => item.href !== "/" && item.href !== "/contact").map((item) =>
              item.sub ? (
                <li key={item.href} className="site-nav__item site-nav__item--sub" ref={subRef}>
                  <Link href={item.href} className="site-nav__link" aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className="site-nav__subtoggle"
                    aria-expanded={subOpen}
                    aria-controls={subId}
                    onClick={() => setSubOpen((v) => !v)}
                  >
                    <Icon name="chevronDown" />
                    <span className="sr-only">Afficher les expertises</span>
                  </button>
                  <div id={subId} className="site-nav__dropdown" hidden={!subOpen}>
                    <ul>
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/expertises/${s.slug}`}
                            aria-current={pathname === `/expertises/${s.slug}` ? "page" : undefined}
                            onClick={() => setSubOpen(false)}
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href="/expertises" className="site-nav__all" onClick={() => setSubOpen(false)}>
                          {t.nav.allServices} <Icon name="arrow" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href} className="site-nav__item">
                  <Link href={item.href} className="site-nav__link" aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Link href="/contact" className="btn btn--sm site-header__cta">
            {t.nav.cta} <span className="nav-cta-arrow" aria-hidden="true"><Icon name="arrow" /></span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="site-header__burger"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
            <span className="sr-only">{t.nav.menu}</span>
          </button>
        </div>
      </div>

      <div
        id={menuId}
        ref={panelRef}
        className="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        hidden={!open}
      >
        <div className="mobile-menu__top container">
          <span className="mobile-menu__label">{t.nav.menu}</span>
          <button type="button" className="mobile-menu__close" onClick={close}>
            <Icon name="close" />
            <span className="sr-only">{t.nav.close}</span>
          </button>
        </div>
        <nav className="container mobile-menu__nav" aria-label={`${t.nav.main} (mobile)`}>
          <ul>
            {items.map((item, i) => (
              <li key={item.href} style={{ ["--i" as string]: i }}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mobile-menu__services" aria-label="Expertises">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/expertises/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn mobile-menu__cta">
            {t.nav.cta} <Icon name="arrow" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
