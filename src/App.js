import React, { useState, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import DynamicHeader from "./CommanComponents/DynamicHeader";
import { headerData } from "./TestData/headerData";
import { lazyImports } from "./Configurations/lazyImports";
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const handleAuthToggle = () => {
    setLoggedIn((prev) => !prev);
  };

  return (
    <div>
      <SpeedInsights />
      <DynamicHeader loggedIn={loggedIn} onAuthToggle={handleAuthToggle} />
      <main style={{ paddingTop: "80px" }}>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            {headerData.items.map(({ route }) => {
              const Component = lazyImports[route];
              return Component ? <Route key={route} path={route} element={<Component />} /> : null;
            })}
          </Routes>
        </Suspense>
      </main>
    </div >
  );
}
