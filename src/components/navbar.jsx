import { useEffect, useState } from 'react'
import { AppBar, Box, Button, Toolbar, Tooltip, Typography, IconButton, Divider, Input, Avatar } from "@mui/material";
import { palette } from '../theme/palette';
import { fonts } from '../theme/fonts';
import { Link, useLocation } from 'react-router-dom';

import profileImage from '../assets/images/profile.jpg';

import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import ChatIcon from '@mui/icons-material/Chat';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

function MainNavbar() {

  const location = useLocation();

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          top: 0,
          height: 64,
          background: palette.cardBg,
          borderBottom: `1px solid ${palette.borderPrimary}`,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignContent: 'center',
          boxShadow: '0 0 0 rgba(0, 0, 0, 0.1)',
          zIndex: 1000
        }}
      >
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-around', width: '100%' }}>

          <Box
            sx={{
              width: '50%'
            }}
          >
            <Input
              placeholder="🔍 Search"
              variant="standard"
              disableUnderline
              sx={{
                color: palette.textPrimary,
                fontFamily: fonts.primary,
                border: `1px solid #b2b2b2`,
                borderRadius: 5,
                padding: '4px 8px',
                '&::placeholder': {
                  color: palette.textSecondary,
                  opacity: 1
                }
              }} />
          </Box>

          <Box
            sx={{
              width: '50%',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 2
            }}
          >
            <Box
              component={Link}
              to="/"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textDecoration: 'none',
                width: 70,
                borderBottom: location.pathname == '/' ? `2px solid ${palette.primaryDark}` : 'none',
              }}>
              <HomeIcon
                sx={{
                  color: location.pathname == '/' ? palette.textPrimary : palette.textMuted,
                  ":hover": 'none'
                }} />
              <Typography
                variant="body2"
                sx={{
                  color: location.pathname == '/' ? palette.textPrimary : palette.textMuted,
                  fontFamily: fonts.primary,
                  fontSize: 12,
                }}
              >
                Inicio
              </Typography>
            </Box>

            <Box
              component={Link}
              to="/mynetwork/"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textDecoration: 'none',
                width: 70,
                borderBottom: location.pathname == '/mynetwork/' ? `2px solid ${palette.primaryDark}` : 'none',
              }}>
              <PeopleIcon
                sx={{
                  color: location.pathname == '/mynetwork/' ? palette.textPrimary : palette.textMuted
                }} />
              <Typography
                variant="body2"
                sx={{
                  color: location.pathname == '/mynetwork/' ? palette.textPrimary : palette.textMuted,
                  fontFamily: fonts.primary,
                  textDecoration: 'none',
                  fontSize: 12,
                }}
              >
                Mi red
              </Typography>
            </Box>

            <Box
              component={Link}
              to="/jobs/"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textDecoration: 'none',
                width: 70,
                borderBottom: location.pathname == '/jobs/' ? `2px solid ${palette.primaryDark}` : 'none',
              }}>
              <WorkIcon
                sx={{
                  color: location.pathname == '/jobs/' ? palette.textPrimary : palette.textMuted
                }} />
              <Typography
                variant="body2"
                sx={{
                  color: location.pathname == '/jobs/' ? palette.textPrimary : palette.textMuted,
                  fontFamily: fonts.primary,
                  textDecoration: 'none',
                  fontSize: 12,
                }}
              >
                Empleos
              </Typography>
            </Box>

            <Box
              component={Link}
              to="/messaging/"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textDecoration: 'none',
                width: 70,
                borderBottom: location.pathname == '/messaging/' ? `2px solid ${palette.primaryDark}` : 'none',
              }}>
              <ChatIcon
                sx={{
                  color: location.pathname == '/messaging/' ? palette.textPrimary : palette.textMuted
                }} />
              <Typography
                variant="body2"
                sx={{
                  color: location.pathname == '/messaging/' ? palette.textPrimary : palette.textMuted,
                  fontFamily: fonts.primary,
                  textDecoration: 'none',
                  fontSize: 12,
                }}
              >
                Mensajes
              </Typography>
            </Box>

            <Box
              component={Link}
              to="/notifications/"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textDecoration: 'none',
                width: 70,
                borderBottom: location.pathname == '/notifications/' ? `2px solid ${palette.primaryDark}` : 'none',
              }}>
              <NotificationsIcon
                sx={{
                  color: location.pathname == '/notifications/' ? palette.textPrimary : palette.textMuted
                }} />
              <Typography
                variant="body2"
                sx={{
                  color: location.pathname == '/notifications/' ? palette.textPrimary : palette.textMuted,
                  fontFamily: fonts.primary,
                  textDecoration: 'none',
                  fontSize: 12,
                }}
              >
                Notificaciones
              </Typography>
            </Box>

            <Box
              component={Link}
              to="/in/fragmentostemporales/"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textDecoration: 'none',
                width: 70,
                borderBottom: location.pathname == '/in/fragmentostemporales/' ? `2px solid ${palette.primaryDark}` : 'none',
              }}>
              <Avatar
                src={profileImage}
                alt="Profile"
                sx={{
                  width: 24,
                  height: 24,
                  color: location.pathname == '/in/fragmentostemporales/' ? palette.textPrimary : palette.textMuted
                }} />
              <Typography
                variant="body2"
                sx={{
                  color: location.pathname == '/in/fragmentostemporales/' ? palette.textPrimary : palette.textMuted,
                  fontFamily: fonts.primary,
                  textDecoration: 'none',
                  fontSize: 12
                }}
              >
                Yo
              </Typography>
            </Box>

          </Box>

        </Toolbar>
      </AppBar>
    </>
  )
}

export default MainNavbar
