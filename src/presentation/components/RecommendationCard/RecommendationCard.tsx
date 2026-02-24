import { useState } from 'react'
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Recommendation } from '@domain/entities/HealthRecord'

interface RecommendationCardProps {
  recommendation: Recommendation
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
  const { t } = useTranslation()
  const [imageError, setImageError] = useState(false)

  // Map recommendation IDs to translation keys
  const getTranslationKey = (id: string) => {
    const keyMap: Record<string, { title: string; description: string }> = {
      '1': {
        title: t('recommendations.recommendedColumn'),
        description: t('recommendations.recommended'),
      },
      '2': {
        title: t('recommendations.recommendedDiet'),
        description: t('recommendations.diet'),
      },
      '3': {
        title: t('recommendations.recommendedBeauty'),
        description: t('recommendations.beauty'),
      },
    }
    return keyMap[id] || { title: recommendation.title, description: recommendation.description }
  }

  const translated = getTranslationKey(recommendation.id)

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
        backgroundColor: 'primary.main',
        '&:hover': {
          transform: 'scale(1.02)',
          transition: 'transform 0.2s',
        },
      }}
    >
      <Box sx={{ position: 'relative', height: '240px' }}>
        {!imageError ? (
          <CardMedia
            component="img"
            height="240"
            image={recommendation.imageUrl}
            alt={recommendation.title}
            sx={{ objectFit: 'cover', opacity: 0.8, width: '100%', height: '100%' }}
            onError={handleImageError}
          />
        ) : (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              backgroundColor: 'primary.main',
            }}
          />
        )}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'linear-gradient(135deg, rgba(255,150,60,0.8), rgba(255,204,33,0.8))',
            padding: '24px',
            textAlign: 'center',
          }}
        >
          <Typography
            variant="h2"
            sx={{
              color: 'white',
              fontWeight: 400,
              mb: 1,
              fontSize: '22px',
            }}
          >
            {translated.title}
          </Typography>
          <Box
            sx={{
              width: '56px',
              height: '2px',
              backgroundColor: 'white',
              mb: 1,
            }}
          />
          <Typography
            variant="body1"
            sx={{
              color: 'white',
              fontWeight: 300,
            }}
          >
            {translated.description}
          </Typography>
        </Box>
      </Box>
    </Card>
  )
}

export default RecommendationCard

