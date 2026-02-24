import { Box, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation()

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
  }

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <Button
        variant={i18n.language === 'ja' ? 'contained' : 'outlined'}
        size="small"
        onClick={() => changeLanguage('ja')}
        sx={{
          minWidth: '40px',
          padding: '4px 12px',
          fontSize: '12px',
          backgroundColor: i18n.language === 'ja' ? 'primary.light' : 'transparent',
          color: i18n.language === 'ja' ? 'white' : 'white',
          borderColor: 'white',
          '&:hover': {
            backgroundColor: i18n.language === 'ja' ? 'primary.main' : 'rgba(255,255,255,0.1)',
            borderColor: 'white',
          },
        }}
      >
        JA
      </Button>
      <Button
        variant={i18n.language === 'en' ? 'contained' : 'outlined'}
        size="small"
        onClick={() => changeLanguage('en')}
        sx={{
          minWidth: '40px',
          padding: '4px 12px',
          fontSize: '12px',
          backgroundColor: i18n.language === 'en' ? 'primary.light' : 'transparent',
          color: i18n.language === 'en' ? 'white' : 'white',
          borderColor: 'white',
          '&:hover': {
            backgroundColor: i18n.language === 'en' ? 'primary.main' : 'rgba(255,255,255,0.1)',
            borderColor: 'white',
          },
        }}
      >
        EN
      </Button>
    </Box>
  )
}

export default LanguageSwitcher

