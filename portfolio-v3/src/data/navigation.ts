/** The site's main pages, in menu order. Used by both the top navbar (Navbar.astro) and the footer (Footer.astro). */
export const NAV_LINKS: { href: string; label: string }[] = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/features", label: "Features" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
];
