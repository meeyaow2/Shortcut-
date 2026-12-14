"use client";

import { Bookmark, ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";
import { preloadSearch } from "@/hooks/useSearch";
import { useHydrated } from "@/hooks/useStore";
import { SearchBox } from "../search/SearchBox";
import { Keycap } from "../ui/primitives";
import { ContextSwitch } from "./ContextSwitch";
import { currentHref, currentSection, nav, type NavSection } from "./nav";

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  // Remounts the search box each time the palette opens, so it starts empty.
  const [session, setSession] = useState(0);

  function openPalette() {
    opener.current = document.activeElement as HTMLElement | null;
    setSession((n) => n + 1);
    dialog.current?.showModal();
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const commandK =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !isTyping(event.target);
      if (commandK || slash) {
        event.preventDefault();
        if (!dialog.current?.open) openPalette();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const hydrated = useHydrated();
  const isMac =
    hydrated &&
    /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const active = currentHref(pathname);
  const section = currentSection(pathname);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <div className="page flex h-14 items-center gap-4 nav:gap-6">
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2 font-display text-lg font-semibold tracking-tight"
          >
            <span
              aria-hidden
              className="inline-flex size-7 items-center justify-center rounded-sm border border-b-[3px] border-ink bg-mark text-sm"
            >
              S
            </span>
            Shortcut
          </Link>

          {/* The full navigation shows from the width at which it fits beside the logo and search. */}
          <nav aria-label="Main" className="hidden flex-1 nav:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) =>
                item.groups ? (
                  <NavMenu
                    key={item.label}
                    item={item}
                    active={active}
                    current={section === item.label}
                  />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active === item.href ? "page" : undefined}
                      className={linkClass(section === item.label)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <Link
            href="/saved"
            aria-current={active === "/saved" ? "page" : undefined}
            className="ml-auto inline-flex size-11 items-center justify-center gap-1.5 rounded-sm text-ink-2 hover:bg-wash hover:text-ink aria-[current]:text-ink nav:ml-0 nav:h-9 nav:w-auto nav:px-2.5 nav:text-sm"
          >
            <Bookmark aria-hidden className="size-5 nav:size-4" />
            <span className="sr-only nav:not-sr-only">Saved</span>
          </Link>

          <button
            type="button"
            onClick={openPalette}
            onPointerEnter={() => void preloadSearch()}
            onFocus={() => void preloadSearch()}
            aria-haspopup="dialog"
            className="inline-flex h-11 items-center gap-2 rounded-sm border border-line-strong px-3 text-sm text-ink-2 hover:border-ink hover:text-ink nav:h-9 nav:px-2.5"
          >
            <Search aria-hidden className="size-4" />
            <span>Search</span>
            <span className="hidden items-center gap-0.5 nav:inline-flex">
              <Keycap>{isMac ? "⌘" : "Ctrl"}</Keycap>
              <Keycap>K</Keycap>
            </span>
          </button>

          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            aria-haspopup="dialog"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-sm text-ink hover:bg-wash nav:hidden"
          >
            <Menu aria-hidden className="size-6" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>

        <MobileMenu ref={menu} active={active} section={section} />

        <dialog
          ref={dialog}
          aria-label="Search Shortcut"
          onClick={(event) =>
            event.target === dialog.current && dialog.current?.close()
          }
          onClose={() => opener.current?.focus()}
          className="m-auto mt-[10vh] w-[min(44rem,calc(100vw-2rem))] overflow-hidden rounded-lg border border-line-strong bg-paper p-0 text-ink shadow-[0_24px_60px_-24px_rgb(20_23_31/0.5)]"
        >
          <SearchBox
            key={session}
            variant="palette"
            autoFocus
            onDone={() => dialog.current?.close()}
            hint={<Keycap>esc</Keycap>}
          />
        </dialog>
      </header>

      {/* Scrolls away with the page; the choice it sets is remembered. */}
      <div
        role="region"
        aria-label="Guidance region"
        className="border-b border-line"
      >
        <div className="page flex h-14 items-center justify-start md:h-11 nav:justify-end">
          <ContextSwitch />
        </div>
      </div>
    </>
  );
}

function linkClass(current: boolean): string {
  const state = current
    ? "font-semibold text-ink after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:bg-ink"
    : "text-ink-2 hover:text-ink";
  return `relative flex h-14 items-center gap-1.5 whitespace-nowrap px-2.5 text-[0.9375rem] transition-colors ${state}`;
}

/** A nav item that opens a menu of grouped pages. Closes on Escape, an outside click, or choosing a page. */
function NavMenu({
  item,
  active,
  current,
}: {
  item: NavSection;
  active: string | null;
  current: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const groups = item.groups ?? [];
  const wide = groups.length > 2;

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={wrapper}
      className="relative"
      onBlur={(event) => {
        // Tabbing out of the open menu closes it.
        if (open && !wrapper.current?.contains(event.relatedTarget as Node))
          setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={linkClass(current)}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div
          className={`pop-in nav-pop area-keys absolute left-0 top-full z-30 -mt-1 max-h-[calc(100dvh-5rem)] overflow-y-auto ${
            wide ? "w-[46rem] columns-3 gap-2" : "w-80"
          }`}
        >
          {groups.map((group) => (
            <div key={group.label} className="break-inside-avoid pb-2">
              <p className="px-2.5 pb-0.5 pt-1.5 text-sm font-semibold text-ink-3">
                {group.label}
              </p>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.href ? "page" : undefined}
                      className="min-h-9 rounded-md px-2.5 py-1.5 text-[0.9375rem] text-ink-2 hover:bg-wash hover:text-ink aria-[current]:font-semibold aria-[current]:text-ink"
                    >
                      <span>
                        {link.label}
                        {link.hint && (
                          <span className="block text-sm font-normal text-ink-3">
                            {link.hint}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </li>
  );
}

interface MobileMenuProps {
  ref: RefObject<HTMLDialogElement | null>;
  active: string | null;
  section: string | null;
}

/**
 * The navigation as a drawer, for widths where the bar does not fit. It is a
 * modal dialog, so focus stays inside it and Escape closes it. Each section
 * expands in place; the one holding the current page starts open.
 */
function MobileMenu({ ref, active, section }: MobileMenuProps) {
  const close = () => ref.current?.close();
  const linkClassFor = (href: string, nested: boolean) =>
    `flex min-h-12 items-center rounded-sm px-3 text-[1.0625rem] ${nested ? "pl-5" : "font-medium"} ${
      active === href
        ? "bg-wash font-semibold text-ink"
        : "text-ink-2 hover:bg-wash hover:text-ink"
    }`;

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      onClick={(event) => event.target === ref.current && close()}
      className="my-0 ml-auto mr-0 h-dvh max-h-none w-[min(22rem,100vw)] max-w-none overflow-y-auto border-l border-line-strong bg-paper p-0 text-ink nav:hidden"
    >
      <div className="flex h-14 items-center justify-between border-b border-line pl-5 pr-3">
        <p className="font-display text-lg font-semibold tracking-tight">
          Menu
        </p>
        <button
          type="button"
          onClick={close}
          autoFocus
          className="inline-flex size-11 items-center justify-center rounded-sm hover:bg-wash"
        >
          <X aria-hidden className="size-6" />
          <span className="sr-only">Close menu</span>
        </button>
      </div>
      <nav aria-label="Main" className="area-keys p-2">
        <ul className="space-y-0.5">
          {nav.map((item) =>
            item.groups ? (
              <li key={item.label}>
                <details open={section === item.label} className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-sm px-3 text-[1.0625rem] font-medium text-ink hover:bg-wash [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      className="size-5 text-ink-3 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="pb-2">
                    {item.groups.map((group) => (
                      <div key={group.label}>
                        {item.groups!.length > 1 && (
                          <p className="px-5 pb-0.5 pt-2 text-sm text-ink-3">
                            {group.label}
                          </p>
                        )}
                        <ul className="space-y-0.5">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={close}
                                aria-current={
                                  active === link.href ? "page" : undefined
                                }
                                className={linkClassFor(link.href, true)}
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={active === item.href ? "page" : undefined}
                  className={linkClassFor(item.href, false)}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
          <li>
            <Link
              href="/saved"
              onClick={close}
              aria-current={active === "/saved" ? "page" : undefined}
              className={linkClassFor("/saved", false)}
            >
              Saved
            </Link>
          </li>
        </ul>
      </nav>
      <div className="border-t border-line p-5">
        <ContextSwitch />
      </div>
    </dialog>
  );
}
