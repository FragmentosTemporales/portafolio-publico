import { useState } from 'react';
import {
  Box,
} from '@mui/material';
import MainNavbar from '../components/Navbar.jsx';
import { Footer } from '../components/footer.jsx';
import palette from '../theme/palette.jsx';

const drawerWidth = 300;

export default function MainLayout({ children }) {

  return (
    <Box sx={{
      textAlign: 'center',
      backgroundColor: palette.primaryDark,
    }}>
      <MainNavbar/>
      <Box sx={{minHeight:"60vh"}}>
      {children}
      </Box>
      {/* <Footer/> */}

    </Box>
  );
}