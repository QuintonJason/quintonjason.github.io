import React from "react";
import Layout from "./src/layouts";
import {
  finishPageChange,
  startPageTransitions
} from "./src/utils/pageTransitions";

export const onInitialClientRender = startPageTransitions;

export const onRouteUpdate = finishPageChange;

export const wrapPageElement = ({ element, props }) => {
  // On a missing page the address bar shows the bad URL, so ask Gatsby which
  // page it is showing. That's only known in the browser, not during a build.
  const page = props.pageResources && props.pageResources.page;
  const pagePath = page ? page.path : props.location.pathname;

  return <Layout pagePath={pagePath}>{element}</Layout>;
};
