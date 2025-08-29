import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
export function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDrawer = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 260, height: "100%", display: "flex", flexDirection: "column" }} role="presentation">
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        px={2}
        py={1.5}
        sx={{ borderBottom: "1px solid #e0e0e0" }}
      >
        <Typography variant="subtitle1" fontWeight="bold">
          Menu
        </Typography>
        <IconButton onClick={()=>toggleDrawer(false)} size="small">
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ flex: 1 }}>
        {["Flight Booking"].map((text) => (
          <ListItem key={text} disablePadding>
            <ListItemButton onClick={() =>
            {
              navigate(`/${text.toLowerCase().replace(/\s+/g, "-")}`);
              toggleDrawer(false);
            }
              }>
              <ListItemText primary={text} />
              <ArrowForwardIosIcon fontSize="small" />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <IconButton onClick={()=>toggleDrawer(true)} sx={{ color: "#212D98" }}>
        <MenuIcon />
      </IconButton>
      <Drawer anchor="left" open={open} onClose={()=>toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </>
  );
}

export default function DenseAppBar() {
  return (
    <Box sx={{ flexGrow: 1}}>
      <AppBar position="static" color="transparent">
        <Toolbar variant="dense">
          <Navbar />
          <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
          <Box display="flex" alignItems="center" ml={1}>
            <img src="/assets/logo.svg" alt="logo" width="40" />
            <Typography variant="h6" color="#212D98" ml={1}>
              <span style={{ fontWeight: "700" }}>ALTIUS</span>FLY
            </Typography>
          </Box>
           <Box display="flex" alignItems="flex-end" ml={1}>
             <img src="/assets/Notifications.jpg" alt="logo" width="25" style={{margin:1, marginRight:2}} />
              <img src="/assets/Profile.jpg" alt="logo" width="25" style={{margin:1}}  />
              <img src="/assets/ArrowDown.jpg" alt="logo" width="20" style={{margin:1}}  />
          </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}


