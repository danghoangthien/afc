import { Card, CardActionArea, Box, Typography } from '@mui/material'

interface RecordTypeCardProps {
  title: string
  subtitle: string
  imageUrl: string
}

const RecordTypeCard: React.FC<RecordTypeCardProps> = ({
  title,
  subtitle,
  imageUrl,
}) => {
  return (
    <Card
      sx={{
        borderRadius: '0px',
        boxShadow: 'none',
        border: '4px solid #FFCC21',
      }}
    >
      <CardActionArea
        sx={{
          position: 'relative',
          height: 0,
          paddingTop: '100%', // square
          overflow: 'hidden',
          backgroundColor: '#414141',
        }}
      >
        <Box
          component="img"
          src={imageUrl}
          alt={title}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'grayscale(1)',
            opacity: 0.6,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}
        >
          <Typography
            variant="h2"
            sx={{
              mb: 1,
              letterSpacing: '0.08em',
            }}
          >
            {title}
          </Typography>
          <Box
            sx={{
              backgroundColor: '#FFCC21',
              padding: '4px 16px',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: '#FFFFFF',
                fontWeight: 400,
              }}
            >
              {subtitle}
            </Typography>
          </Box>
        </Box>
      </CardActionArea>
    </Card>
  )
}

export default RecordTypeCard


