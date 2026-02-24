import { useState } from 'react'
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material'
import { HealthRecord } from '@domain/entities/HealthRecord'

interface HealthRecordCardProps {
  record: HealthRecord
}

const HealthRecordCard: React.FC<HealthRecordCardProps> = ({ record }) => {
  const [imageError, setImageError] = useState(false)

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <Card
      sx={{
        position: 'relative',
        borderRadius: '8px',
        overflow: 'hidden',
        cursor: 'pointer',
        '&:hover': {
          transform: 'scale(1.02)',
          transition: 'transform 0.2s',
        },
      }}
    >
      <Box sx={{ position: 'relative', height: '144px', backgroundColor: '#E0E0E0' }}>
        {!imageError ? (
          <CardMedia
            component="img"
            height="144"
            image={record.imageUrl}
            alt={record.title}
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
              {record.title}
            </Typography>
          </Box>
        )}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
            padding: '8px',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'white',
              fontWeight: 400,
            }}
          >
            {record.title}
          </Typography>
        </Box>
      </Box>
    </Card>
  )
}

export default HealthRecordCard

