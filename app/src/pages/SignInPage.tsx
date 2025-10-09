/**
 * Auth0のサインインページへ遷移するためのページ
 */

import { useAuth0 } from "@auth0/auth0-react";
import { Box, styled } from "@mui/material";

export const SignInPageContainer = styled(Box)({
  width: "100%",
  minHeight: " 100vh",
  padding: 0, // 必要なら調整
  margin: 0, // 必要なら調整
  boxSizing: "border-box",

  display: "flex", // 必要ならflexで揃える
  alignItems: "center", // 垂直中央揃え
  justifyContent: "center", // 水平中央揃え
  flexDirection: "column",
});

const SignInPage = () => {
  const { loginWithRedirect } = useAuth0();

  return (
    <SignInPageContainer>
      <button
        onClick={async () => {
          await loginWithRedirect();
        }}
      >
        ログイン
      </button>
    </SignInPageContainer>
  );
};

export default SignInPage;
