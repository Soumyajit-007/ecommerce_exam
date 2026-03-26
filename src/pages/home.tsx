import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { 
  Grid as Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  Typography, 
  CardActions, 
  Button, 
  CircularProgress, 
  Box, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  TextField 
} from '@mui/material';
import { fetchProducts } from '../api/api';
import { addToCart } from '../store/cartSlice';
import type{ Product } from '../types/types';

// Styles to make input fields white and visible on dark background
const inputStyles = {
  '& .MuiInputLabel-root': { color: '#bbb' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#fff' },
  '& .MuiInputBase-input': { color: '#fff' },
  '& .MuiOutlinedInput-root': {
    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
    '&:hover fieldset': { borderColor: '#fff' },
    '&.Mui-focused fieldset': { borderColor: '#fff' },
  },
  '& .MuiSvgIcon-root': { color: '#fff' }
};

// Currency Formatter Utility
const formatINR = (usdPrice: number) => 
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(usdPrice * 83);

export const Home = () => {
  const dispatch = useDispatch();
  
  // 1. Fetch products using React Query
  const { data: products, isLoading, error } = useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  // 2. State for Filtering and Sorting
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [minRating, setMinRating] = useState<number | ''>('');
  const [sortParam, setSortParam] = useState<string>('');

  // 3. Logic for Filtering and Sorting (Memoized for performance)
  const processedProducts = useMemo(() => {
    if (!products) return [];
    
    let result = [...products];

    // Filter by Price (USD converted to INR for logic)
    if (maxPrice !== '') {
      result = result.filter(p => (p.price * 83) <= maxPrice);
    }

    // Filter by Rating
    if (minRating !== '') {
      result = result.filter(p => p.rating.rate >= minRating);
    }

    // Sorting Logic
    if (sortParam === 'price_asc') result.sort((a, b) => a.price - b.price);
    if (sortParam === 'price_desc') result.sort((a, b) => b.price - a.price);
    if (sortParam === 'name_asc') result.sort((a, b) => a.title.localeCompare(b.title));
    if (sortParam === 'name_desc') result.sort((a, b) => b.title.localeCompare(a.title));

    return result;
  }, [products, maxPrice, minRating, sortParam]);

  if (isLoading) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
      <CircularProgress sx={{ color: '#fff' }} />
    </Box>
  );

  if (error) return (
    <Typography color="error" align="center" mt={5}>
      Error loading products. Please check your connection.
    </Typography>
  );

  return (
    <Box sx={{ width: '100%', px: { xs: 1, sm: 2 } }}>
      
      {/* Filters & Sorting Bar */}
      <Box 
        display="flex" 
        gap={2} 
        mb={5} 
        flexWrap="wrap" 
        sx={{ width: '100%', justifyContent: 'flex-start' }}
      >
        <TextField 
          label="Max Price (₹)" 
          type="number" 
          value={maxPrice} 
          onChange={(e) => setMaxPrice(e.target.value === '' ? '' : Number(e.target.value))} 
          sx={{ ...inputStyles, width: { xs: '100%', sm: 180 } }}
        />

        <TextField 
          label="Min Rating (0-5)" 
          type="number" 
          inputProps={{ min: 0, max: 5, step: 0.1 }}
          value={minRating} 
          onChange={(e) => setMinRating(e.target.value === '' ? '' : Number(e.target.value))} 
          sx={{ ...inputStyles, width: { xs: '100%', sm: 200 } }} 
        />

        <FormControl sx={{ ...inputStyles, minWidth: { xs: '100%', sm: 220 } }}>
          <InputLabel id="sort-label">Sort Products</InputLabel>
          <Select 
            labelId="sort-label"
            value={sortParam} 
            label="Sort Products" 
            onChange={(e) => setSortParam(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="price_asc">Price: Low to High</MenuItem>
            <MenuItem value="price_desc">Price: High to Low</MenuItem>
            <MenuItem value="name_asc">Name: A to Z</MenuItem>
            <MenuItem value="name_desc">Name: Z to A</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Full-Width Grid Layout */}
      <Grid container spacing={3} sx={{ width: '100%', margin: 0 }}>
        {processedProducts.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 2.4 }} key={product.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                bgcolor: '#1e1e1e', 
                color: 'white',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'scale(1.02)', boxShadow: '0 8px 16px rgba(0,0,0,0.5)' }
              }}
            >
              <CardMedia 
                component="img" 
                height="240" 
                image={product.image} 
                alt={product.title} 
                sx={{ objectFit: 'contain', p: 3, bgcolor: 'white' }} 
              />
              
              <CardContent sx={{ flexGrow: 1, p: 2 }}>
                <Typography 
                  variant="subtitle1" 
                  sx={{ fontWeight: 'bold', height: '3em', overflow: 'hidden', mb: 1 }}
                >
                  {product.title}
                </Typography>
                
                <Typography variant="caption" sx={{ color: '#888', textTransform: 'uppercase', letterSpacing: 1 }}>
                  {product.category}
                </Typography>

                <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
                  <Typography variant="h6" sx={{ color: '#90caf9', fontWeight: 'bold' }}>
                    {formatINR(product.price)}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 0.5, 
                      color: '#ffb300', 
                      fontWeight: 'bold' 
                    }}
                  >
                    ⭐ {product.rating.rate}
                  </Typography>
                </Box>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button 
                  fullWidth 
                  variant="contained" 
                  onClick={() => dispatch(addToCart(product))}
                  sx={{ 
                    fontWeight: 'bold', 
                    py: 1.2, 
                    textTransform: 'none',
                    fontSize: '1rem'
                  }}
                >
                  Add to Cart
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      {processedProducts.length === 0 && (
        <Typography variant="h6" sx={{ color: '#666', textAlign: 'center', mt: 10 }}>
          No products found matching your filters.
        </Typography>
      )}
    </Box>
  );
};