import { GetStaticProps, GetStaticPaths } from 'next';
import { Container, Grid, Typography, Button, Card, CardMedia, Box } from '@mui/material';
import { products } from '@/data/mockData';
import { Product } from '@/types';
import styled from 'styled-components';

const ProductContainer = styled(Container)`
  padding: 2rem 0;
`;

const ProductImage = styled(CardMedia)`
  height: 400px;
  width: 100%;
`;

const PriceText = styled(Typography)`
  color: #1976d2;
  font-weight: bold;
  font-size: 2rem;
  margin: 1rem 0;
`;

const BuyButton = styled(Button)`
  padding: 1rem 2rem;
  font-size: 1.2rem;
`;

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  return (
    <ProductContainer maxWidth="lg">
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <ProductImage
            component="img"
            image={product.image}
            alt={product.name}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h3" component="h1" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          <PriceText>
            R$ {product.price.toFixed(2)}
          </PriceText>
          <Box sx={{ mt: 3 }}>
            <BuyButton variant="contained" color="primary" size="large">
              Adicionar ao Carrinho
            </BuyButton>
          </Box>
        </Grid>
      </Grid>
    </ProductContainer>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const product = products.find(p => p.id === parseInt(params?.id as string));
  
  if (!product) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      product,
    },
  };
};