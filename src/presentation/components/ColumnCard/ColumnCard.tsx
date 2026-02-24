import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material'
import { Column } from '@domain/entities/HealthRecord'

interface ColumnCardProps {
  column: Column
}

const ColumnCard: React.FC<ColumnCardProps> = ({ column }) => {
  const navigate = useNavigate()
  const [imageError, setImageError] = useState(false)

  const handleImageError = () => {
    setImageError(true)
  }

  const handleClick = () => {
    navigate('/record')
  }

  const formattedDate = column.date
    .toLocaleDateString('ja-JP')
    .replace(/\//g, '.')

  return (
    <Card
      onClick={handleClick}
      sx={{
        borderRadius: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: 'none',
        '&:hover': {
          boxShadow: 4,
          transition: 'box-shadow 0.2s',
        },
      }}
    >
      <Box sx={{ position: 'relative', height: 200, backgroundColor: '#E0E0E0' }}>
        {!imageError ? (
          <CardMedia
            component="img"
            image={column.imageUrl}
            alt={column.title}
            sx={{ objectFit: 'cover', width: '100%', height: '100%' }}
            onError={handleImageError}
          />
        ) : (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#E0E0E0',
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {column.title}
            </Typography>
          </Box>
        )}
        {/* Date label overlay (yellow bar) */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            backgroundColor: '#FFCC21',
            px: 2,
            py: 0.5,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 400,
            }}
          >
            {formattedDate}
          </Typography>
        </Box>
      </Box>
      <CardContent sx={{ padding: '12px 16px 0 16px', '&:last-child': { paddingBottom: 0 } }}>
        <Typography
          variant="body1"
          sx={{
            mb: 1,
            fontSize: '14px',
            lineHeight: '20px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {column.description}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: '12px',
            color: '#FF963C',
            margin: 0,
            paddingBottom: '16px',
          }}
        >
          {column.tags.join(' ')}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default ColumnCard

