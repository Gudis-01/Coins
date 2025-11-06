import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';

export default function About() {
  return (
    <Box
      sx={{
        backgroundColor: '#f9fafc',
        py: 6,
        px: 2,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 900,
          width: '100%',
          borderRadius: 3,
          p: { xs: 4, md: 6 },
          backgroundColor: '#ffffff',
          boxShadow: '0px 8px 20px rgba(0,0,0,0.08)',
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          sx={{
            textAlign: 'center',
            mb: 3,
            fontFamily: 'Roboto, sans-serif',
            fontWeight: 700,
            color: '#1a1a1a',
            letterSpacing: '0.5px',
          }}
        >
          Acerca de las Criptomonedas
        </Typography>

        <Divider
          sx={{
            width: 80,
            height: 4,
            backgroundColor: '#d4af37',
            borderRadius: 2,
            mx: 'auto',
            mb: 4,
          }}
        />

        <Box sx={{ lineHeight: 1.8 }}>
          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontFamily: 'Roboto, sans-serif',
              fontSize: '1.05rem',
              color: '#333',
            }}
          >
            Las <strong>criptomonedas</strong> son activos digitales que utilizan la <strong>criptografía</strong> para garantizar la seguridad de las transacciones, controlar la creación de nuevas unidades y verificar la transferencia de activos. A diferencia de las monedas tradicionales, no son emitidas por una autoridad central, sino que funcionan en redes descentralizadas basadas en <strong>tecnología blockchain</strong>.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontFamily: 'Roboto, sans-serif',
              fontSize: '1.05rem',
              color: '#333',
            }}
          >
            El origen de este ecosistema se remonta a 2009 con la creación de <strong>Bitcoin</strong> por un individuo o grupo bajo el seudónimo de <strong>Satoshi Nakamoto</strong>. Bitcoin introdujo el concepto de un sistema financiero descentralizado, donde las transacciones se registran públicamente y son validadas por una red de usuarios denominada <strong>mineros</strong>.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontFamily: 'Roboto, sans-serif',
              fontSize: '1.05rem',
              color: '#333',
            }}
          >
            Posteriormente surgieron otras criptomonedas como <strong>Ethereum</strong>, que amplió el uso de la blockchain mediante los <strong>contratos inteligentes (smart contracts)</strong>. Estos permiten la ejecución automática de acuerdos digitales sin intermediarios, dando origen a sectores innovadores como las <strong>finanzas descentralizadas (DeFi)</strong> y los <strong>tokens no fungibles (NFTs)</strong>.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontFamily: 'Roboto, sans-serif',
              fontSize: '1.05rem',
              color: '#333',
            }}
          >
            El proceso de <strong>minería</strong> consiste en resolver complejos problemas criptográficos para validar transacciones y asegurar la red. A cambio, los mineros reciben recompensas en forma de criptomonedas. Sin embargo, este proceso requiere un alto consumo energético, motivo por el cual han surgido alternativas como los mecanismos de consenso basados en <strong>Proof of Stake (PoS)</strong>.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontFamily: 'Roboto, sans-serif',
              fontSize: '1.05rem',
              color: '#333',
            }}
          >
            Aunque las criptomonedas ofrecen beneficios como la transparencia, la seguridad y la eliminación de intermediarios, también presentan riesgos significativos: <strong>alta volatilidad</strong>, posibles <strong>fraudes</strong> y la pérdida de activos por errores en la custodia o falta de conocimiento técnico. Por ello, se recomienda precaución y educación financiera antes de invertir.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontFamily: 'Roboto, sans-serif',
              fontSize: '1.05rem',
              color: '#333',
              fontStyle: 'italic',
            }}
          >
            Las criptomonedas representan una transformación profunda en la forma en que concebimos el dinero y las finanzas. Su evolución continuará marcando el futuro de la economía digital y redefiniendo los sistemas financieros globales.
          </Typography>

          <Divider
            sx={{
              my: 4,
              borderColor: '#e0e0e0',
            }}
          />

          <Typography
            variant="body1"
            sx={{
              textAlign: 'center',
              fontFamily: 'Roboto, sans-serif',
              fontSize: '1.1rem',
              color: '#d4af37',
              fontWeight: 600,
              mt: 3,
            }}
          >
            Conoce, entiende y participa con responsabilidad en el nuevo mundo financiero impulsado por la tecnología blockchain.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
