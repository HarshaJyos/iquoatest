import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { CampaignForm } from './components/CampaignForm'
import { CampaignList } from './components/CampaignList'
import { ProductList } from './components/ProductList'
import { CampaignProvider } from './context/CampaignContext'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CampaignProvider>
        <Container maxWidth="lg">
          <Box
            sx={{
              mt: 8,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Typography
              component="h1"
              variant="h2"
              align="center"
              color="text.primary"
              gutterBottom
            >
              Smart Retail Promotions Hub
            </Typography>
            <Typography variant="h5" align="center" color="text.secondary" paragraph>
              Manage your retail campaigns efficiently and effectively
            </Typography>
          </Box>
          <ProductList />
          <CampaignForm />
          <CampaignList />
        </Container>
      </CampaignProvider>
    </ThemeProvider>
  )
}

export default App
