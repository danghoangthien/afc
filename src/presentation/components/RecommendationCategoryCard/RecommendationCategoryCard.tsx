import { Card, Box, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Recommendation } from '@domain/entities/HealthRecord'

interface RecommendationCategoryCardProps {
  recommendation: Recommendation
}

const RecommendationCategoryCard: React.FC<RecommendationCategoryCardProps> = ({
  recommendation,
}) => {
  const { t } = useTranslation()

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
      '4': {
        title: t('recommendations.recommendedHealth'),
        description: t('recommendations.health'),
      },
    }
    return keyMap[id] || { title: recommendation.title, description: recommendation.description }
  }

  const translated = getTranslationKey(recommendation.id)

  return (
    <Card
      sx={{
        backgroundColor: '#414141',
        borderRadius: 0,
        boxShadow: 'none',
        border: '2px solid #FFCC21',
        textAlign: 'center',
        paddingY: 3,
        paddingX: 2,
        minHeight: '144px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Typography
        variant="h2"
        sx={{
          color: '#FFCC21',
          fontSize: '18px',
          fontWeight: 400,
          letterSpacing: '0.08em',
          mb: 1.5,
          lineHeight: '22px',
        }}
      >
        {translated.title}
      </Typography>
      {/* Separator line */}
      <Box
        sx={{
          width: '56px',
          height: '1px',
          backgroundColor: '#777777',
          mb: 1.5,
        }}
      />
      <Typography
        variant="body2"
        sx={{
          color: '#FFFFFF',
          fontSize: '14px',
          fontWeight: 300,
        }}
      >
        {translated.description}
      </Typography>
    </Card>
  )
}

export default RecommendationCategoryCard


