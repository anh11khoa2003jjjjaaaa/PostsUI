import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';

const Header = () => (
  <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
    <Toolbar>
      <Typography variant="h6" component="div">
        My Dashboard
      </Typography>
      <Box sx={{ flexGrow: 1 }} />
      {/* Bạn có thể thêm user info hoặc icon */}
    </Toolbar>
  </AppBar>
);

export default Header;
