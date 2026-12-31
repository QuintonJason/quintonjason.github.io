import React from "react";

export { wrapPageElement } from "./gatsby-browser";

// Pages are built in light mode, so this runs before the first paint to stop a
// white flash for anyone using dark mode. Keep it in step with
// componentDidMount and setTheme in src/layouts/index.js.
const setInitialTheme = `(function () {
  var theme;
  try { theme = localStorage.getItem("qj-theme"); } catch (error) {}
  if (!theme && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) theme = "dark";
  var isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  document.documentElement.classList.toggle("theme-dark", isDark);
})();`;

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <script
      key="initial-theme"
      dangerouslySetInnerHTML={{ __html: setInitialTheme }}
    />,
  ]);
};
