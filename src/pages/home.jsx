import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { useState, useEffect } from "react";
import { CardActionArea } from "@mui/material";
import { Link } from "react-router";

function Home({ sortOrder, limit }) {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd')
      .then(response => {
        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setCoins(data);
        setError(null);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setError('Error al cargar los datos de criptomonedas');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Aplicar filtros y ordenamiento
  useEffect(() => {
    if (coins.length === 0) return;

    let processedCoins = [...coins];
    
    console.log('Aplicando filtros:', { 
      sortOrder, 
      limit, 
      totalCoins: coins.length,
      coinsSample: coins.slice(0, 3).map(c => ({ name: c.name, price: c.current_price }))
    });
    
    // Aplicar ordenamiento
    if (sortOrder === 'ascending') {
      processedCoins.sort((a, b) => a.current_price - b.current_price);
      console.log('Ordenado ascendente');
    } else if (sortOrder === 'descending') {
      processedCoins.sort((a, b) => b.current_price - a.current_price);
      console.log('Ordenado descendente');
    }
    
    // Aplicar límite
    if (limit && limit > 0) {
      processedCoins = processedCoins.slice(0, limit);
      console.log('Aplicado límite:', limit);
    }
    
    console.log('Coins después de filtrar:', processedCoins.length);
    setFilteredCoins(processedCoins);
  }, [coins, sortOrder, limit]);

  if (loading) {
    return <div>Cargando datos de criptomonedas...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Mostrando {filteredCoins.length} de {coins.length} criptomonedas
        {limit && ` (Límite: ${limit})`}
      </Typography>
      
      <Grid container spacing={2}>
        {filteredCoins.map((coin) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={coin.id}>
            <Card>
              <CardActionArea 
                sx={{ display: 'flex', justifyContent: 'space-between' }}
                component={Link}
                to={"/detail/" + coin.id}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flex: '1 0 auto' }}>
                    <Typography component="div" variant="h5">
                      {coin.name}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      component="div"
                      sx={{ color: 'text.secondary' }}
                    >
                      {coin.symbol.toUpperCase()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Precio: ${coin.current_price}
                    </Typography>
                  </CardContent>
                </Box>
                <CardMedia
                  component="img"
                  sx={{ width: 151 }}
                  image={coin.image}
                  alt={`${coin.name} logo`}
                />
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Home;