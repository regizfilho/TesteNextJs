import { AppProps } from 'next/app';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { SWRConfig } from 'swr';
import { Navbar } from '@/components/Navbar';
import api from '@/lib/axios';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
  },
});

const fetcher = (url: string) => api.get(url).then(res => res.data);

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SWRConfig
      value={{
        fetcher,
        errorRetryCount: 3,
        dedupingInterval: 10000,
        onError: (error) => {
          console.error('SWR Error:', error);
        },
      }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Navbar />
        <Component {...pageProps} />
      </ThemeProvider>
    </SWRConfig>
  );
}