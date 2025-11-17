import React from "react";

export const lazyImports = {
  "/": React.lazy(() => import("../Pages/HomePage")),
  "/aboutus": React.lazy(() => import("../Pages/AboutUsPage")),
  "/services": React.lazy(() => import("../Pages/ServicesPage")),
  "/portfolio": React.lazy(() => import("../Pages/PortfolioPage")),
  "/careers": React.lazy(() => import("../Pages/CareersPage")),
  "/blog": React.lazy(() => import("../Pages/BlogPage")),
  
};
