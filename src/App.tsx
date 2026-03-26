import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider, useSelector } from 'react-redux';
import { store } from './store';
import type { RootState } from './store';
import { AppBar, Toolbar, Typography, Button, Container, Badge, IconButton, Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import HomeIcon from '@mui/icons-material/Home';
import { Home } from './pages/home';
import { Cart } from './pages/cart';

const queryClient = new QueryClient();


const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#0f1111', paper: '#1e1e1e' },
  },
});

const Navbar = () => {
  const cartItemCount = useSelector((state: RootState) => 
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <AppBar position="sticky" sx={{ bgcolor: '#131921', mb: 0 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box display="flex" alignItems="center" gap={1}>
          <IconButton component={Link} to="/" color="inherit">
            <HomeIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', display: { xs: 'none', sm: 'block' } }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>DESI-STORE</Link>
          </Typography>
        </Box>

        <Button color="inherit" component={Link} to="/cart" sx={{ textTransform: 'none' }}>
          <Badge badgeContent={cartItemCount} color="error">
            <ShoppingCartIcon />
          </Badge>
          <Typography sx={{ ml: 1, fontWeight: 'bold' }}>Cart</Typography>
        </Button>
      </Toolbar>
    </AppBar>
  );
};

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <Box sx={{ minHeight: '100vh', bgcolor: '#0f1111' }}>
              <Navbar />
              <Container maxWidth={false} disableGutters={true} sx={{ px: { xs: 2, md: 4 }, py: 3 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/cart" element={<Cart />} />
                </Routes>
              </Container>
            </Box>
          </Router>
        </QueryClientProvider>
      </Provider>
    </ThemeProvider>
  );
}

export default App;