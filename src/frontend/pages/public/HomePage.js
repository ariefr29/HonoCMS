import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { PublicLayout } from '../../layouts/PublicLayout';
export const HomePage = () => {
    return (_jsx(PublicLayout, { title: "Welcome", children: _jsx("section", { class: "hero-section", children: _jsxs("div", { class: "container text-center", children: [_jsx("h1", { class: "hero-title", children: "Starterkit Hono + HTMX \uD83D\uDE80" }), _jsx("p", { class: "hero-subtitle", children: "Membangun monolith cepat tanpa repot setup. Dilengkapi Drizzle ORM, dual-mode database (Turso/SQLite) dan deploy otomatis ke Vercel." }), _jsxs("div", { class: "hero-actions pt-4", children: [_jsx("a", { href: "/admin/login", class: "btn btn-primary btn-lg", children: "Masuk CMS Area" }), _jsx("a", { href: "https://hono.dev", target: "_blank", class: "btn btn-outline btn-lg", children: "Baca Docs" })] })] }) }) }));
};
