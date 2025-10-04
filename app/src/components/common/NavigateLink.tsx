import { Box, styled } from "@mui/material";
import type { ReactNode } from "react";
import { Link } from "react-router";

interface NavLinkProps {
  children: ReactNode | string;
  path: string;
}

export const LinkContainer = styled(Box)({
  padding: "5px",
});

const NavigateLink = (props: NavLinkProps) => {
  const { children, path } = props;

  return (
    <LinkContainer>
      <Link to={path}>{children}</Link>
    </LinkContainer>
  );
};

export default NavigateLink;
