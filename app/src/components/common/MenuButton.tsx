import { MenuItem } from "@mui/material";
import type { ReactNode } from "react";

interface MenuButtonProps {
  label: string;
  onClick: () => void;
  icon?: ReactNode;
}

const MenuButton = (props: MenuButtonProps) => {
  const { label, onClick, icon } = props;

  return (
    <MenuItem onClick={onClick}>
      {label}
      {icon}
    </MenuItem>
  );
};

export default MenuButton;
