import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ConfigPage from "./pages/ConfigPage";
import { useAuth0 } from "@auth0/auth0-react";
import SignInPage from "./pages/SignInPage";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./AppLayout";
import NotFoundPage from "./pages/NotFoundPage";
import { Box, CircularProgress, Container } from "@mui/material";

const PROTECTED_ROUTES = [
  {
    path: "/home",
    element: <HomePage />,
  },
  {
    path: "/config",
    element: <ConfigPage />,
  },
];

const AppRoutes = () => {
  const { isAuthenticated, isLoading } = useAuth0();

  // Auth0のローディング
  if (isLoading)
    return (
      <Container>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="80vh"
        >
          <CircularProgress />
        </Box>
      </Container>
    );

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/home" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* ログインページ */}
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/home" replace /> : <SignInPage />
        }
      />

      {/* 未定義のパスへアクセスした場合 */}
      <Route path="*" element={<NotFoundPage />} />

      {/* 認証が必要なルート */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          {PROTECTED_ROUTES.map((route) => (
            <Route path={route.path} element={route.element} />
          ))}
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
