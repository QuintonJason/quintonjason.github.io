import React from "react";
import Layout from "./src/layouts";

const VIEW_TRANSITION_TIMEOUT = 450;

const prefersReducedMotion = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const onInitialClientRender = () => {
  if (
    typeof document === "undefined" ||
    typeof document.startViewTransition !== "function" ||
    prefersReducedMotion() ||
    typeof window.___navigateTo !== "function"
  ) {
    return;
  }

  const navigateTo = window.___navigateTo;

  window.___navigateTo = pathname => {
    if (!pathname || pathname === window.location.pathname) {
      navigateTo(pathname);
      return;
    }

    document.startViewTransition(
      () =>
        new Promise(resolve => {
          navigateTo(pathname);
          window.setTimeout(resolve, VIEW_TRANSITION_TIMEOUT);
        })
    );
  };
};

export const wrapPageElement = ({ element, props }) => {
  // On a missing page the address bar shows the bad URL, so ask Gatsby which
  // page it is showing. That's only known in the browser, not during a build.
  const page = props.pageResources && props.pageResources.page;
  const pagePath = page ? page.path : props.location.pathname;

  return <Layout pagePath={pagePath}>{element}</Layout>;
};
