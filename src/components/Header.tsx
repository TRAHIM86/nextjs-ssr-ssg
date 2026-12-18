import { Suspense } from "react";
import { Nav } from "./Nav";

export const Header = () => {
  return (
    <Suspense fallback={null}>
      <Nav />
    </Suspense>
  );
};
