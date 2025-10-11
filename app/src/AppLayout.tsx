import { Outlet } from "react-router-dom";
import { AppHeader } from "./components/AppHeader";
import { AppFooter } from "./components/AppFooter";
import { Box, styled } from "@mui/material";

export const AppContainer = styled(Box)({
  width: "100%",
  //height: "100%",
  minHeight: " 100vh",
  padding: 0, // 必要なら調整
  margin: 0, // 必要なら調整
  boxSizing: "border-box",

  display: "flex", // 必要ならflexで揃える
  alignItems: "start", // 垂直中央揃え
  justifyContent: "start", // 水平中央揃え
  flexDirection: "column",

  position: "relative",
  paddingBottom: "60px",
});

const AppLayout = () => {
  return (
    <AppContainer>
      <AppHeader />

      <Outlet />
      <AppFooter />
    </AppContainer>
  );
};

export default AppLayout;
