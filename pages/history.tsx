import { Container, Typography, Card, CardContent, List, ListItem, ListItemText, Divider } from '@mui/material';
import { purchaseHistory } from '@/data/mockData';
import styled from 'styled-components';

const HistoryContainer = styled(Container)`
  padding: 2rem 0;
`;

const HistoryCard = styled(Card)`
  margin-bottom: 1rem;
`;

const TotalText = styled(Typography)`
  color: #1976d2;
  font-weight: bold;
`;

export default function History() {
  return (
    <HistoryContainer maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
        Histórico de Compras
      </Typography>
      {purchaseHistory.map((purchase) => (
        <HistoryCard key={purchase.id}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Pedido #{purchase.id} - {purchase.date}
            </Typography>
            <List>
              {purchase.products.map((product) => (
                <ListItem key={product.id}>
                  <ListItemText
                    primary={product.name}
                    secondary={`R$ ${product.price.toFixed(2)}`}
                  />
                </ListItem>
              ))}
            </List>
            <Divider />
            <TotalText variant="h6" sx={{ mt: 2 }}>
              Total: R$ {purchase.total.toFixed(2)}
            </TotalText>
          </CardContent>
        </HistoryCard>
      ))}
    </HistoryContainer>
  );
}