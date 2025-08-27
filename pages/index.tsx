import { Container, Typography, Grid, CircularProgress, Alert } from '@mui/material';
import { ProductCard } from '@/components/ProductCard';
import { useProducts } from '@/hooks/useApi';
import styled from 'styled-components';

const PageContainer = styled(Container)`
  padding: 2rem 0;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  margin: 2rem 0;
`;

export default function Home() {
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <PageContainer>
        <LoadingContainer>
          <CircularProgress />
        </LoadingContainer>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <Alert severity="error">
          Erro ao carregar produtos: {error.message}
        </Alert>
      </PageContainer>
    );
  }

  return (
    <PageContainer maxWidth="lg">
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Nossos Produtos
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {products.map((product) => (
          <Grid item key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
}