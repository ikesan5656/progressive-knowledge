import { Button, Menu, MenuItem } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useState, type MouseEvent } from "react";
import MenuButton from "./common/MenuButton";
import { useAuth0 } from "@auth0/auth0-react";

const AccountMenu = () => {
  const { logout } = useAuth0();
  const [anchorEl, setAnchorEl] = useState<null | HTMLButtonElement>(null);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const execLogout = async () => {
    await logout();
    handleClose();
  };

  return (
    <div>
      <Button
        aria-controls="simple-menu"
        aria-haspopup="true"
        onClick={handleClick}
      >
        Open Menu
      </Button>
      <Menu
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem onClick={handleClose}>Profile</MenuItem>
        <MenuItem onClick={handleClose}>My account</MenuItem>
        <MenuButton
          label="ログアウト"
          onClick={execLogout}
          icon={<LogoutIcon />}
        />
      </Menu>
    </div>
  );
};

export default AccountMenu;
