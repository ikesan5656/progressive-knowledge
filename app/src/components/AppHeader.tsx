import { Box, styled } from "@mui/material";
import NavigateLink from "./common/NavigateLink";
import AccountMenu from "./AccountMenu";

const HeaderContainer = styled(Box)({
  width: "100%",
  height: "60px",
  padding: 0, // 必要なら調整
  margin: 0, // 必要なら調整
  backgroundColor: "red",
  display: "flex", // 必要ならflexで揃える
  alignItems: "center", // 垂直中央揃え
  justifyContent: "space-between", // 水平中央揃え
});

const LinkContainer = styled(Box)({
  width: "60%",
  height: "100%",
  padding: 0,
  margin: 0,
  display: "flex",
  alignItems: "center", // 垂直中央揃え
  justifyContent: "start",
});

const SettingsContainer = styled(Box)({
  width: "40%",
  height: "100%",
  padding: 0,
  margin: 0,
  display: "flex",
  alignItems: "center", // 垂直中央揃え
  justifyContent: "right",
});

export const AppHeader = () => {
  return (
    <HeaderContainer>
      <LinkContainer>
        <NavigateLink path="/">Home</NavigateLink>
        <NavigateLink path="/config">config</NavigateLink>
      </LinkContainer>
      <SettingsContainer>
        <AccountMenu />
      </SettingsContainer>
    </HeaderContainer>
  );
};
