import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import ConfigPage from "./pages/ConfigPage";

const PATH = [
  {
    home: "/",
    element: <HomePage />,
  },
  {
    home: "/config",
    element: <ConfigPage />,
  },
];

const AppRoutes = () => {
  return (
    <Routes>
      {PATH.map((path) => (
        <Route path={path.home} element={path.element} />
      ))}
    </Routes>
  );
};

export default AppRoutes;
