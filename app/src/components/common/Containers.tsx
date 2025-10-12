import { Box, styled } from "@mui/material";

export const PageContainer = styled(Box)({
  width: "100%",
  height: "100%",
  padding: 0, // 必要なら調整
  margin: 0, // 必要なら調整
  boxSizing: "border-box",

  display: "flex", // 必要ならflexで揃える
  alignItems: "start", // 垂直中央揃え
  justifyContent: "start", // 水平中央揃え
  flexDirection: "column",
  overflow: "hidden",
});

export const LateralDivisionContainer = styled(Box)({
  width: "100%",
  height: "100%",
  padding: 0, // 必要なら調整
  margin: 0, // 必要なら調整
  boxSizing: "border-box",

  display: "flex", // 必要ならflexで揃える
  alignItems: "start", // 垂直中央揃え
  justifyContent: "start", // 水平中央揃え
  flexDirection: "row",
  backgroundColor: "grey",
  overflow: "hidden",
});
