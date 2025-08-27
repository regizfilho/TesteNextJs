'use client';
import { Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import { Product } from '@/types';
import styled from 'styled-components';
import Link from 'next/link';

const StyledCard = styled(Card)`
  max-width: 345px;
  margin: 1rem;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const PriceText = styled(Typography)`
  color: #1976d2;
  font-weight: bold;
`;

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <StyledCard>
      <CardMedia
        component="img"
        height="200"
        image={product.image}
        alt={product.name}
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.description}
        </Typography>
        <PriceText variant="h6">
          R$ {product.price.toFixed(2)}
        </PriceText>
        <Link href={`/product/${product.id}`} passHref>
          <Button variant="contained" fullWidth sx={{ mt: 2 }}>
            Ver Detalhes
          </Button>
        </Link>
      </CardContent>
    </StyledCard>
  );
};