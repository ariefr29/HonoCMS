import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { BaseLayout } from './BaseLayout';
export const PublicLayout = (props) => {
    return (_jsxs(BaseLayout, { title: props.title, children: [_jsx("header", { class: "public-navbar", children: _jsxs("div", { class: "container nav-inner", children: [_jsx("a", { href: "/", class: "brand", children: "\uD83D\uDE80 Starterkit" }), _jsxs("nav", { class: "nav-links", children: [_jsx("a", { href: "/", children: "Home" }), _jsx("a", { href: "/admin/login", class: "btn btn-outline", children: "Admin CMS" })] })] }) }), _jsx("main", { class: "public-main", children: props.children }), _jsx("footer", { class: "public-footer", children: _jsx("div", { class: "container", children: _jsxs("p", { children: ["\u00A9 ", new Date().getFullYear(), " Hono CMS Starterkit. Build Fast."] }) }) })] }));
};
