import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, IconButton, Typography, Box, TextField, Button
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';

const formatINR = (price: number) => 
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price * 83);

export const Cart = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <Box textAlign="center" mt={10}>
        <Typography variant="h4" color="white" gutterBottom>Your cart is empty</Typography>
        <Button variant="contained" component={Link} to="/" startIcon={<ArrowBackIcon />}>
          Back to Shopping
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" mb={4} fontWeight="bold" color="white">Your Shopping Cart</Typography>
      
      <TableContainer component={Paper} sx={{ bgcolor: '#1e1e1e', borderRadius: 2 }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: '#2a2a2a' }}>
              <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Product</TableCell>
              <TableCell align="right" sx={{ color: '#fff', fontWeight: 'bold' }}>Price</TableCell>
              <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Quantity</TableCell>
              <TableCell align="right" sx={{ color: '#fff', fontWeight: 'bold' }}>Subtotal</TableCell>
              <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Remove</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cartItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={2}>
                    <img src={item.image} alt={item.title} style={{ width: 60, height: 60, objectFit: 'contain', backgroundColor: 'white', padding: '4px', borderRadius: '4px' }} />
                    <Typography variant="subtitle2" sx={{ color: '#fff', maxWidth: 400 }}>{item.title}</Typography>
                  </Box>
                </TableCell>
                <TableCell align="right" sx={{ color: '#fff' }}>{formatINR(item.price)}</TableCell>
                <TableCell align="center">
                  <TextField
                    type="number"
                    size="small"
                    value={item.quantity}
                    onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, Number(e.target.value)) }))}
                    sx={{ width: 70, bgcolor: '#333', borderRadius: 1, input: { color: '#fff', textAlign: 'center' } }}
                  />
                </TableCell>
                <TableCell align="right" sx={{ color: '#90caf9', fontWeight: 'bold' }}>{formatINR(item.price * item.quantity)}</TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => dispatch(removeFromCart(item.id))}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={4} display="flex" justifyContent="flex-end">
        <Box sx={{ p: 4, bgcolor: '#1e1e1e', borderRadius: 2, minWidth: 300, border: '1px solid #333' }}>
          <Typography variant="h6" color="#aaa" gutterBottom>Grand Total:</Typography>
          <Typography variant="h3" color="primary" fontWeight="bold">
            {formatINR(totalAmount)}
          </Typography>
          <Button fullWidth variant="contained" size="large" sx={{ mt: 3, fontWeight: 'bold' }}>
            Proceed to Buy
          </Button>
        </Box>
      </Box>
    </Box>
  );
};