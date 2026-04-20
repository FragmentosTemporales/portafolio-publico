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
import { Link } from 'react-router-dom';


function Home() {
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

  useEffect(() => {
    setTimeout(() => {
      setData(profileData);
      setLoading(false);
    }, 1000);
  }, []);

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

          <Fade in={true} timeout={1000}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'end',
                marginBottom: { xs: 4, md: 0 },
                marginRight: { md: 2 },
                borderRadius: 3,
                width: { md: '70%', xs: '100%' },
                justifyContent: { xs: 'center', md: 'flex-start' }
              }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  background: palette.cardBg,
                  border: `1px solid ${palette.borderPrimary}`,
                  textAlign: 'left',
                  width: { xs: '100%', md: '70%' },
                  boxShadow: '0 0 0 rgba(0, 0, 0, 0.1)',
                  marginBottom: 1,
                }}
              >
                <CardMedia
                  component="img"
                  height="80"
                  image={layoutImage}
                  alt="Layout Image"
                />

                <Box sx={{
                  borderRadius: 3,
                  padding: 1,
                }} >
                  <Avatar
                    component={Link}
                    to="/in/fragmentostemporales/"
                    alt={data.name}
                    src={profileImage}
                    sx={{
                      width: 60,
                      height: 60,
                      margin: '0 auto',
                      marginTop: -5,
                      marginLeft: 0.5,
                      border: `3px solid ${palette.cardBg}`,
                    }}
                  />
                </Box>

                <Typography
                  component={Link}
                  to="/in/fragmentostemporales/"
                  variant="h6"
                  sx={{
                    marginBottom: 0.5,
                    fontSize: 16,
                    marginX: 1,
                    fontWeight: 'bold',
                    color: palette.primaryDark,
                    textDecoration: 'none',
                    width: '100%',
                  }}
                >
                  {data.name}
                </Typography>

                <Typography
                  component={Link}
                  to="/in/fragmentostemporales/"
                  variant="body1"
                  sx={{
                    marginBottom: 0.5,
                    color: palette.primaryDark,
                    fontSize: 12,
                    marginX: 1,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'normal',
                    textDecoration: 'none',
                    width: '100%',
                  }}
                >
                  {data.subtitle}
                </Typography>

                <Typography
                  component={Link}
                  to="/in/fragmentostemporales/"
                  variant="body2"
                  sx={{
                    color: palette.textMuted,
                    fontSize: 12,
                    marginX: 1,
                    textDecoration: 'none',
                    width: '100%',
                    marginBottom: 0.5,
                  }}
                >
                  {data.locations}
                </Typography>

                <Typography
                  component={Link}
                  to="/in/fragmentostemporales/"
                  variant="body2"
                  sx={{
                    fontSize: 16,
                    marginX: 1,
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    width: '100%',
                    color: palette.primaryDark,
                    marginY: 0.5,
                    display: 'block',
                  }}
                >
                  {data.currentCompany}
                </Typography>
              </Card>

              {isSmallScreen && !visible && (
                <Box
                  size='small'
                  onClick={() => {
                    setVisible(true);
                    setShowLess(true);
                  }}
                  sx={{
                    width: '100%',
                    height: 20,
                    fontSize: 14,
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    ":hover": {
                      background: palette.borderPrimary,
                      cursor: 'pointer'
                    },
                  }} >
                  <Typography
                    variant="body2"
                    sx={{
                      color: palette.primaryDark,
                      fontSize: 12,
                      fontWeight: 'bold',
                      marginLeft: 1
                    }}
                  >
                    Ver más
                  </Typography>
                  <KeyboardArrowDownIcon sx={{ fontSize: 16, marginLeft: 1 }} />
                </Box>
              )}

              {visible && (
                <Card
                  sx={{
                    borderRadius: 3,
                    background: palette.cardBg,
                    border: `1px solid ${palette.borderPrimary}`,
                    textAlign: 'left',
                    width: { xs: '100%', md: '70%' },
                    boxShadow: '0 0 0 rgba(0, 0, 0, 0.1)',
                    marginBottom: 1,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: palette.primaryDark,
                      fontSize: 12,
                      marginX: 2,
                      marginTop: 2,
                      fontWeight: 'bold'
                    }}
                  >
                    Visualizaciones del perfil
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: palette.primaryDark,
                      fontSize: 12,
                      marginX: 2,
                      marginY: 2,
                      fontWeight: 'bold'
                    }}
                  >
                    Impresiones de la publicación
                  </Typography>
                </Card>)
              }

              {visible && (
                <Card
                  sx={{
                    borderRadius: 3,
                    background: palette.cardBg,
                    border: `1px solid ${palette.borderPrimary}`,
                    textAlign: 'left',
                    width: { xs: '100%', md: '70%' },
                    boxShadow: '0 0 0 rgba(0, 0, 0, 0.1)',
                    marginBottom: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      marginX: 2,
                      marginTop: 2
                    }}>
                    <BookmarkIcon sx={{ fontSize: 16 }} />
                    <Typography
                      variant="body2"
                      sx={{
                        color: palette.primaryDark,
                        fontSize: 12,
                        fontWeight: 'bold',
                        marginLeft: 1
                      }}
                    >
                      Elementos guardados
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      marginX: 2,
                      marginTop: 2
                    }}>
                    <GroupsIcon sx={{ fontSize: 16 }} />
                    <Typography
                      variant="body2"
                      sx={{
                        color: palette.primaryDark,
                        fontSize: 12,
                        fontWeight: 'bold',
                        marginLeft: 1
                      }}
                    >
                      Grupos
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      marginX: 2,
                      marginTop: 2
                    }}>
                    <NewspaperIcon sx={{ fontSize: 16 }} />
                    <Typography
                      variant="body2"
                      sx={{
                        color: palette.primaryDark,
                        fontSize: 12,
                        fontWeight: 'bold',
                        marginLeft: 1
                      }}
                    >
                      Newsletters
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      marginX: 2,
                      marginY: 2
                    }}>
                    <DateRangeIcon sx={{ fontSize: 16 }} />
                    <Typography
                      variant="body2"
                      sx={{
                        color: palette.primaryDark,
                        fontSize: 12,
                        fontWeight: 'bold',
                        marginLeft: 1
                      }}
                    >
                      Eventos
                    </Typography>
                  </Box>

                </Card>)
              }

              {isSmallScreen && visible && showLess && (
                <Box
                  size='small'
                  onClick={() => {
                    setVisible(false);
                    setShowLess(false);
                  }}
                  sx={{
                    width: '100%',
                    height: 20,
                    fontSize: 14,
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    ":hover": {
                      background: palette.borderPrimary,
                      cursor: 'pointer'
                    },
                  }} >
                  <Typography
                    variant="body2"
                    sx={{
                      color: palette.primaryDark,
                      fontSize: 12,
                      fontWeight: 'bold',
                      marginLeft: 1
                    }}
                  >
                    Show less
                  </Typography>
                  <KeyboardArrowUpIcon sx={{ fontSize: 16, marginLeft: 1 }} />
                </Box>
              )}

            </Box>
          </Fade>

          <Fade in={true} timeout={1000}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginBottom: { xs: 4, md: 0 },
                marginRight: { md: 2 },
                borderRadius: 3,
                width: { md: '100%', xs: '100%' },
              }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  background: palette.cardBg,
                  border: `1px solid ${palette.borderPrimary}`,
                  textAlign: 'center',
                  width: '100%',
                  boxShadow: '0 0 0 rgba(0, 0, 0, 0.1)',
                  minHeight: '130px',
                }}
              >
                <Box>

                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      padding: 2
                    }}
                  >
                    <Box>
                      <Avatar
                        alt={data.name}
                        src={profileImage}
                        sx={{ width: 50, height: 50, marginRight: 2 }}
                      />

                    </Box>
                    <Input
                      placeholder="Start a post"
                      variant="standard"
                      disableUnderline
                      sx={{
                        color: palette.textPrimary,
                        fontFamily: fonts.primary,
                        border: `1px solid #b2b2b2`,
                        borderRadius: 5,
                        padding: 1,
                        width: "100%",
                        '&::placeholder': {
                          color: palette.textSecondary,
                          opacity: 1
                        }
                      }} />
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingX: 1,
                      paddingBottom: 1,
                      justifyContent: 'space-around'
                    }}
                  >
                    <Button
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                      }}
                    >
                      <SmartDisplayIcon sx={{ color: '#5f9b41', marginRight: 1 }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: palette.textMuted,
                          fontFamily: fonts.primary,
                          fontWeight: 'bold'
                        }}
                      >
                        Video
                      </Typography>
                    </Button>

                    <Button
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center'
                      }}
                    >
                      <PhotoSizeSelectActualIcon sx={{ color: '#378fe9', marginRight: 1 }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: palette.textMuted,
                          fontFamily: fonts.primary,
                          fontWeight: 'bold'
                        }}
                      >
                        Foto
                      </Typography>
                    </Button>

                    <Button
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center'
                      }}
                    >
                      <RateReviewIcon sx={{ color: '#e06847', marginRight: 1 }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: palette.textMuted,
                          fontFamily: fonts.primary,
                          fontWeight: 'bold'
                        }}
                      >
                        Escribir artículo
                      </Typography>
                    </Button>
                  </Box>

                </Box>

              </Card>

              <Box sx={{
                width: '100%',
                marginTop: 0.5,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'start'
              }}>
                <Divider sx={{ width: { md: '70%', xs: '60%' }, paddingTop: 1 }} />
                <Typography
                  variant="body2"
                  sx={{
                    color: palette.textMuted,
                    fontFamily: fonts.primary,
                    fontSize: 12,
                    width: { lg: '15%', md: '15%', xs: '30%' },
                    textAlign: 'left',
                    marginLeft: 2
                  }}
                >
                  Ordenar por:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: palette.textMuted,
                    fontFamily: fonts.primary,
                    fontSize: 12,
                    width: { lg: '10%', md: '15%', xs: '20%' },
                    fontWeight: 'bold',
                  }}
                >
                  Recientes
                </Typography>
              </Box>

            </Box>
          </Fade>

          <Fade in={true} timeout={1000}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'start',
                marginBottom: { xs: 4, md: 0 },
                marginRight: { md: 2 },
                borderRadius: 3,
                width: { md: '70%', xs: '100%' },
                justifyContent: { xs: 'center', md: 'flex-start' }
              }}
            >

              <Card
                sx={{
                  borderRadius: 3,
                  background: palette.cardBg,
                  border: `1px solid ${palette.borderPrimary}`,
                  textAlign: 'left',
                  paddingX: 1,
                  width: { xs: '100%', md: '70%' },
                  marginBottom: 1,
                  boxShadow: '0 0 0 rgba(0, 0, 0, 0.1)',
                  minHeight: '130px',
                }}
              >

                <Typography
                  variant="body1"
                  sx={{
                    marginBottom: 2,
                    paddingTop: 1,
                    paddingLeft: 1,
                    fontFamily: fonts.primary,
                    fontWeight: 'bold'
                  }}
                >
                  El pasatiempo de hoy
                </Typography>
              </Card>

              <Card
                sx={{
                  borderRadius: 3,
                  background: palette.cardBg,
                  border: `1px solid ${palette.borderPrimary}`,
                  textAlign: 'left',
                  padding: 1,
                  width: { xs: '100%', md: '70%' },
                  marginBottom: 2,
                  boxShadow: '0 0 0 rgba(0, 0, 0, 0.1)'
                }}
              >

                <Typography
                  variant="body1"
                  sx={{
                    marginBottom: 2,
                    paddingTop: 1,
                    paddingLeft: 1,
                    fontFamily: fonts.primary,
                    fontWeight: 'bold'
                  }}
                >
                  Añadir a tu feed
                </Typography>
              </Card>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  textAlign: "center",
                  width: { xs: '100%', md: '70%' },
                }}>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "row", md: "column" },
                    justifyContent: "space-around",
                    width: "100%",
                    textAlign: "center"
                  }}>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-around",
                      width: "100%",
                      textAlign: "center"
                    }}>

                    <Typography
                      variant="body1"
                      sx={{
                        color: palette.textMuted,
                        fontFamily: fonts.primary,
                        fontSize: 10,
                        marginBottom: 1
                      }}
                    >
                      Acerca de
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        color: palette.textMuted,
                        fontFamily: fonts.primary,
                        fontSize: 10,
                        marginBottom: 1
                      }}
                    >
                      Accesibilidad
                    </Typography>

                  </Box>

                  <Box sx={{ display: "flex", flexDirection: { xs: "row", md: "column" }, justifyContent: "space-around", width: "100%", textAlign: "center" }}>

                    <Typography
                      variant="body1"
                      sx={{
                        color: palette.textMuted,
                        fontFamily: fonts.primary,
                        fontSize: 10,
                        marginBottom: 1
                      }}
                    >
                      Centro de ayuda
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        color: palette.textMuted,
                        fontFamily: fonts.primary,
                        fontSize: 10,
                        marginBottom: 1
                      }}
                    >
                      Privacidad y condiciones
                    </Typography>

                  </Box>

                </Box>


                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "row", md: "column" },
                    justifyContent: "space-around",
                    width: "100%",
                    textAlign: "center"
                  }}>

                  <Box sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-around",
                    width: "100%",
                    textAlign: "center"
                  }}>

                    <Typography
                      variant="body1"
                      sx={{
                        color: palette.textMuted,
                        fontFamily: fonts.primary,
                        fontSize: 10,
                        marginBottom: 1
                      }}
                    >
                      Opciones de publicidad
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: palette.textMuted,
                        fontFamily: fonts.primary,
                        fontSize: 10,
                        marginBottom: 1
                      }}
                    >
                      Publicidad
                    </Typography>
                  </Box>

                  <Typography
                    variant="body1"
                    sx={{
                      color: palette.textMuted,
                      fontFamily: fonts.primary,
                      fontSize: 10,
                      marginBottom: 1
                    }}
                  >
                    Servicios empresariales
                  </Typography>

                </Box>

                <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-around", width: "100%", textAlign: "center" }}>
                  <Typography
                    variant="body1"
                    sx={{
                      marginBottom: 2,
                      color: palette.textMuted,
                      fontFamily: fonts.primary,
                      fontSize: 10,
                      marginBottom: 1
                    }}
                  >
                    Descargar la aplicación de LinkedIn
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      marginBottom: 2,
                      color: palette.textMuted,
                      fontFamily: fonts.primary,
                      fontSize: 10,
                      marginBottom: 1
                    }}
                  >
                    Más
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-around", width: "100%", textAlign: "center" }}>
                  <Typography
                    variant="body1"
                    sx={{
                      marginBottom: 2,
                      color: palette.primaryDark,
                      fontFamily: fonts.primary,
                      fontSize: 12,
                      fontWeight: 'bold',
                      marginBottom: 1
                    }}
                  >
                    Cristian Rivera Acevedo © {new Date().getFullYear()}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Fade>

        </Box>
      )}
    </MainLayout>
  )
}

export default Home
