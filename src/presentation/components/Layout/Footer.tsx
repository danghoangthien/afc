import { Box, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

const Footer: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#414141',
        color: 'white',
        padding: '24px',
        textAlign: 'center',
        marginTop: 'auto',
      }}
    >
      <Typography variant="body2">{t('footer.copyright')}</Typography>
    </Box>
  )
}

export default Footer

