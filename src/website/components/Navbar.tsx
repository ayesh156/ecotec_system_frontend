import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  useMediaQuery,
  useTheme,
  Container,
  Divider,
} from '@mui/material';
import {
  ShoppingCart,
  Menu as MenuIcon,
  Close,
  Home,
  Category,
  Info,
  ContactMail,
  Build,
  PointOfSale,
  ChevronRight,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Home', path: '/', icon: <Home /> },
  { label: 'Products', path: '/products', icon: <Category /> },
  { label: 'Services', path: '/services', icon: <Build /> },
  { label: 'About', path: '/about', icon: <Info /> },
  { label: 'Contact', path: '/contact', icon: <ContactMail /> },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { cartCount, toggleCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: scrolled
            ? 'rgba(10, 10, 12, 0.92)'
            : 'rgba(10, 10, 12, 0.6)',
          backdropFilter: 'blur(24px)',
          borderBottom: scrolled
            ? '1px solid rgba(0, 200, 83, 0.15)'
            : '1px solid rgba(255, 255, 255, 0.04)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          maxWidth: '1600px',
          margin: '0 auto',
          left: 0,
          right: 0,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              justifyContent: 'space-between',
              minHeight: { xs: 64, md: 72 },
              px: { xs: 0, md: 1 },
            }}
          >
            {/* Logo */}
            <Link
              to="/"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
            >
              <Box
                component="img"
                src="/logo.png"
                alt="Ecotec Computer Solutions Logo"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2,
                  objectFit: 'contain',
                  p: 0.3,
                  backgroundColor: 'rgba(16, 185, 129, 0.08)',
                  boxShadow: '0 0 20px rgba(16, 185, 129, 0.25)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 0 30px rgba(16, 185, 129, 0.45)',
                    transform: 'scale(1.05)',
                  },
                }}
              />
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: { xs: '1rem', md: '1.2rem' },
                    background: 'linear-gradient(135deg, #10b981, #34d399)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1.2,
                  }}
                >
                  ECOTEC
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.6rem',
                    color: '#9a9aa0',
                    letterSpacing: '2px',
                    fontWeight: 500,
                    display: { xs: 'none', sm: 'block' },
                  }}
                >
                  COMPUTER SOLUTIONS
                </Typography>
              </Box>
            </Link>

            {/* Desktop Nav Links */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                {navLinks.map((link) => (
                  <Button
                    key={link.path}
                    component={Link}
                    to={link.path}
                    sx={{
                      color:
                        location.pathname === link.path
                          ? '#10b981'
                          : '#c7c7cc',
                      fontWeight: location.pathname === link.path ? 700 : 500,
                      fontSize: '0.9rem',
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      position: 'relative',
                      overflow: 'hidden',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 4,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: location.pathname === link.path ? '60%' : '0%',
                        height: 2,
                        borderRadius: 1,
                        background: 'linear-gradient(90deg, #10b981, #34d399)',
                        transition: 'width 0.3s ease',
                      },
                      '&:hover': {
                        color: '#10b981',
                        backgroundColor: 'rgba(0, 200, 83, 0.05)',
                        '&::after': {
                          width: '60%',
                        },
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
              </Box>
            )}

            {/* Right Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 1.5 }, flexShrink: 0 }}>
              {/* Desktop POS System Pill Button */}
              {!isMobile && (
                <Button
                  component={Link}
                  to="/system"
                  startIcon={
                    <PointOfSale
                      className="pos-icon"
                      sx={{
                        fontSize: 18,
                        color: '#34d399',
                        transition: 'color 0.25s ease, transform 0.25s ease',
                      }}
                    />
                  }
                  sx={{
                    borderRadius: '9999px',
                    px: 2,
                    py: 0.8,
                    backgroundColor: 'rgba(10, 14, 18, 0.72)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    color: '#f8fafc',
                    fontWeight: 600,
                    fontSize: '0.84rem',
                    lineHeight: 1.2,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      borderColor: '#10b981',
                      backgroundColor: 'rgba(16, 185, 129, 0.14)',
                      transform: 'translateY(-1px)',
                      boxShadow: '0 6px 20px -4px rgba(16, 185, 129, 0.4)',
                      '& .pos-icon': {
                        color: '#6ee7b7',
                        transform: 'scale(1.08)',
                      },
                    },
                    '&:focus-visible': {
                      outline: '2px solid #10b981',
                      outlineOffset: '2px',
                      boxShadow: '0 0 0 4px rgba(16, 185, 129, 0.25)',
                    },
                  }}
                >
                  POS System
                </Button>
              )}

              {/* Cart */}
              <IconButton
                id="cart-button"
                onClick={toggleCart}
                sx={{
                  color: '#c7c7cc',
                  position: 'relative',
                  '&:hover': { color: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.12)' },
                }}
              >
                <Badge
                  badgeContent={cartCount}
                  color="primary"
                  sx={{
                    '& .MuiBadge-badge': {
                      background: 'linear-gradient(135deg, #10b981, #34d399)',
                      fontWeight: 700,
                      fontSize: '0.7rem',
                    },
                  }}
                >
                  <ShoppingCart />
                </Badge>
              </IconButton>

              {/* Mobile Menu Toggle */}
              {isMobile && (
                <IconButton
                  onClick={() => setMobileOpen(true)}
                  sx={{
                    color: '#c7c7cc',
                    '&:hover': { color: '#10b981' },
                  }}
                >
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Spacer */}
      <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{
          sx: {
            '& .MuiBackdrop-root': {
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(4px)',
            }
          }
        }}
        sx={{
          '& .MuiDrawer-paper': {
            width: 300,
            backgroundColor: '#000000',
            borderLeft: '1px solid rgba(0, 200, 83, 0.2)',
          }
        }}
      >
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box
                component="img"
                src="/logo.png"
                alt="Ecotec Computer Solutions Logo"
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 1.5,
                  objectFit: 'contain',
                  p: 0.25,
                  backgroundColor: 'rgba(16, 185, 129, 0.08)',
                }}
              />
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: '1.05rem',
                    lineHeight: 1.1,
                    background: 'linear-gradient(135deg, #10b981, #34d399)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  ECOTEC
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.55rem',
                    color: '#9a9aa0',
                    letterSpacing: '1.6px',
                    fontWeight: 500,
                  }}
                >
                  COMPUTER SOLUTIONS
                </Typography>
              </Box>
            </Box>
            <IconButton
              onClick={() => setMobileOpen(false)}
              sx={{ color: '#9a9aa0' }}
            >
              <Close />
            </IconButton>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 2 }} />

          <List>
            {navLinks.map((link) => (
              <ListItem
                key={link.path}
                component={Link}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  color:
                    location.pathname === link.path ? '#10b981' : '#c7c7cc',
                  backgroundColor:
                    location.pathname === link.path
                      ? 'rgba(16, 185, 129, 0.12)'
                      : 'transparent',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 200, 83, 0.05)',
                    color: '#10b981',
                  },
                  textDecoration: 'none',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: 'inherit',
                    minWidth: 40,
                  }}
                >
                  {link.icon}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography sx={{ fontWeight: location.pathname === link.path ? 700 : 500 }}>
                      {link.label}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 2 }} />

          {/* Mobile POS System Portal Card */}
          <Box
            component={Link}
            to="/system"
            onClick={() => setMobileOpen(false)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              width: '100%',
              p: 1.75,
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(5, 150, 105, 0.06) 100%)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              textDecoration: 'none',
              transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover, &:active': {
                borderColor: '#10b981',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(5, 150, 105, 0.1) 100%)',
                boxShadow: '0 6px 20px -4px rgba(16, 185, 129, 0.35)',
                '& .pos-chevron': {
                  transform: 'translateX(4px)',
                },
              },
              '&:focus-visible': {
                outline: '2px solid #10b981',
                outlineOffset: '2px',
              },
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(16, 185, 129, 0.16)',
                color: '#34d399',
                flexShrink: 0,
              }}
            >
              <PointOfSale sx={{ fontSize: 22 }} />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  lineHeight: 1.25,
                }}
              >
                POS System
              </Typography>
              <Typography
                sx={{
                  color: '#94a3b8',
                  fontSize: '0.75rem',
                  lineHeight: 1.3,
                }}
              >
                Management Portal
              </Typography>
            </Box>
            <ChevronRight
              className="pos-chevron"
              sx={{
                color: '#34d399',
                fontSize: 22,
                transition: 'transform 0.25s ease',
              }}
            />
          </Box>

          <Box sx={{ mt: 'auto', pt: 3 }}>
            <Typography
              sx={{
                fontSize: '0.72rem',
                color: '#64748b',
                textAlign: 'center',
              }}
            >
              © {new Date().getFullYear()} Ecotec Computer Solutions
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}