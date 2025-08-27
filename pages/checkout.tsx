import { Container, Typography, Card, CardContent, TextField, Button, Grid, Box } from '@mui/material';
import styled from 'styled-components';

const CheckoutContainer = styled(Container)`
  padding: 2rem 0;
`;

const CheckoutCard = styled(Card)`
  padding: 2rem;
`;

const TotalBox = styled(Box)`
  background-color: #f5f5f5;
  padding: 1rem;
  border-radius: 8px;
  margin: 1rem 0;
`;

export default function Checkout() {
  return (
    <CheckoutContainer maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
        Finalizar Compra
      </Typography>
      <CheckoutCard>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Dados de Entrega
            </Typography>
            <TextField fullWidth label="Nome Completo" margin="normal" />
            <TextField fullWidth label="CEP" margin="normal" />
            <TextField fullWidth label="Endereço" margin="normal" />
            <TextField fullWidth label="Cidade" margin="normal" />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Pagamento
            </Typography>
            <TextField fullWidth label="Número do Cartão" margin="normal" />
            <TextField fullWidth label="Nome no Cartão" margin="normal" />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField fullWidth label="Validade" margin="normal" />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="CVV" margin="normal" />
              </Grid>
            </Grid>
            <TotalBox>
              <Typography variant="h6">
                Total: R$ 1.299,99
              </Typography>
            </TotalBox>
            <Button variant="contained" fullWidth size="large">
              Finalizar Compra
            </Button>
          </Grid>
        </Grid>
      </CheckoutCard>
    </CheckoutContainer>
  );
}