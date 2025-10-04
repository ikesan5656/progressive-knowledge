import { Box, styled } from "@mui/material";

const FooterContainer = styled(Box)({
  position: "absolute",
  bottom: 0,

  /* 以下 背景色やテキストカラーなどはお好みで指定してください */
  backgroundColor: "blue",
  color: "#fff",
  textAlign: "center",
  height: "60px",
  width: "100%",
});

export const AppFooter = () => {
  return (
    <FooterContainer>
      <p>test</p>
    </FooterContainer>
  );
};
