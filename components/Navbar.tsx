'use client';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { ShoppingCart, Person, History } from '@mui/icons-material';
import Link from 'next/link';
import styled from 'styled-components';

const StyledAppBar = styled(AppBar)`
  margin-bottom: 2rem;
`;

const NavButton = styled(Button)`
  margin: 0 0.5rem;
  color: white;
`;

export const Navbar = () => {
  return (
    <StyledAppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
            E-Commerce
          </Link>
        </Typography>
        <Box>
          <Link href="/" passHref>
            <NavButton startIcon={<ShoppingCart />}>
              Produtos
            </NavButton>
          </Link>
          <Link href="/history" passHref>
            <NavButton startIcon={<History />}>
              Histórico
            </NavButton>
          </Link>
          <Link href="/checkout" passHref>
            <NavButton startIcon={<ShoppingCart />}>
              Checkout
            </NavButton>
          </Link>
          <Link href="/login" passHref>
            <NavButton startIcon={<Person />}>
              Login
            </NavButton>
          </Link>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};