import { useEffect, useState } from 'react'
import { useMediaQuery } from '@mui/material';
import { Avatar, Box, Button, Card, CardMedia, CircularProgress, Divider, Fade, Input, LinearProgress, Paper, Typography } from "@mui/material";
import { palette } from '../theme/palette';
import MainNavbar from '../components/navbar';
import MainLayout from '../layouts/mainLayout';
import { fonts } from '../theme/fonts';

import SmartDisplayIcon from '@mui/icons-material/SmartDisplay';
import PhotoSizeSelectActualIcon from '@mui/icons-material/PhotoSizeSelectActual';
import RateReviewIcon from '@mui/icons-material/RateReview';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import GroupsIcon from '@mui/icons-material/Groups';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import DateRangeIcon from '@mui/icons-material/DateRange';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';


import { profileData } from '../data/profileData';

import profileImage from '../assets/images/profile.jpg';
import layoutImage from '../assets/images/layout.jpg';



function Notifications() {
  const [data, setData] = useState(profileData);
  const [loading, setLoading] = useState(true);

  const isSmallScreen = useMediaQuery('(max-width:767px)');

  const [visible, setVisible] = useState(!isSmallScreen);
  const [showLess, setShowLess] = useState(false);

  useEffect(() => {
    if (!isSmallScreen) {
      setVisible(true);
      setShowLess(false);
    } else {
      setVisible(false);
      setShowLess(false);
    }
  }, [isSmallScreen]);


  const { name: nombre } = data;

  return (
    <MainLayout>
      {loading ? (
        <Box
          sx={{
            display: 'flex',
            minHeight: '80vh',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: palette.primary,
            paddingX: 4,
            paddingY: 10,
          }}>
          <Typography variant="body1" sx={{ color: palette.textMuted, fontFamily: fonts.primary }}>
            Cargando información básica...
          </Typography>
          <LinearProgress sx={{ width: '20%', mt: 2 }} />

        </Box>
      ) : (
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            minHeight: '100vh',
            background: palette.primary,
            paddingX: 4,
            paddingY: 10,
          }}>


        </Box>
      )}
    </MainLayout>
  )
}

export default Notifications
