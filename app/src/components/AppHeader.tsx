import { Box, styled } from "@mui/material";
import NavigateLink from "./common/NavigateLink";

const HeaderContainer = styled(Box)({
  width: "100%",
  height: "60px",
  padding: 0, // 必要なら調整
  margin: 0, // 必要なら調整
  backgroundColor: "red",
  display: "flex", // 必要ならflexで揃える
  alignItems: "center", // 垂直中央揃え
  justifyContent: "start", // 水平中央揃え
});

export const AppHeader = () => {
  return (
    <HeaderContainer>
      <NavigateLink path="/">Home</NavigateLink>
      <NavigateLink path="/config">config</NavigateLink>
    </HeaderContainer>
  );
};
