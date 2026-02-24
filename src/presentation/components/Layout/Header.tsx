import { AppBar, Toolbar, Typography, Box } from '@mui/material'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

const Header: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation()

  const menuItems = [
    { label: t('header.record'), path: '/record' },
    { label: t('header.column'), path: '/column' },
  ]

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: '#414141',
        boxShadow: 'none',
      }}
    >
      <Toolbar
        sx={{
          maxWidth: '1280px',
          width: '100%',
          margin: '0 auto',
          justifyContent: 'space-between',
        }}
      >
        <Typography
          variant="h1"
          component="div"
          sx={{
            color: 'white',
            cursor: 'pointer',
            fontWeight: 400,
          }}
          onClick={() => navigate('/')}
        >
          {t('common.appName')}
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
          {menuItems.map((item) => (
            <Typography
              key={item.path}
              variant="body1"
              sx={{
                color: location.pathname === item.path ? 'primary.light' : 'white',
                cursor: 'pointer',
                borderBottom: location.pathname === item.path ? '2px solid' : 'none',
                borderColor: 'primary.light',
                paddingBottom: '4px',
                '&:hover': { opacity: 0.8 },
              }}
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </Typography>
          ))}
          <LanguageSwitcher />
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Header
