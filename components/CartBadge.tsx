import { Badge, IconButton } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useStore } from '@/stores/useStore';

export const CartBadge = () => {
  const cart = useStore((state) => state.cart);
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <IconButton color="inherit">
      <Badge badgeContent={cartItemsCount} color="secondary">
        <ShoppingCart />
      </Badge>
    </IconButton>
  );
};