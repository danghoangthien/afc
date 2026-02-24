# Health App - Frontend Challenge

A modern health tracking application built with React, TypeScript, and Vite, following Clean Architecture principles.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Material-UI (MUI)** - UI component library
- **React Router** - Routing
- **Recharts** - Chart library for data visualization
- **i18next & react-i18next** - Internationalization (i18n) with Japanese as default language

## Architecture

This project follows Clean Architecture principles with the following layers:

### Domain Layer
- **Entities**: Core business objects (`HealthRecord`, `Column`, `Recommendation`)
- **Repositories**: Interfaces defining data access contracts

### Application Layer
- **Use Cases**: Business logic and application-specific operations
  - `GetHealthRecordsUseCase`
  - `GetColumnsUseCase`
  - `GetRecommendationsUseCase`

### Infrastructure Layer
- **Repositories**: Concrete implementations of repository interfaces
  - `HealthRecordRepositoryImpl` - Mock data implementation

### Presentation Layer
- **Components**: Reusable UI components
- **Pages**: Page-level components
- **Hooks**: Custom React hooks (if needed)
- **Theme**: Material-UI theme configuration

## Project Structure

```
src/
├── domain/              # Domain layer
│   ├── entities/        # Business entities
│   └── repositories/    # Repository interfaces
├── application/         # Application layer
│   └── useCases/        # Use cases
├── infrastructure/      # Infrastructure layer
│   └── repositories/    # Repository implementations
└── presentation/        # Presentation layer
    ├── components/      # UI components
    ├── pages/           # Page components
    └── theme.ts         # MUI theme
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Features

- **Home Page (Top Page)**: 
  - Displays recommendations
  - Interactive charts (Body Record, Exercise, Diary)
  - Health records grid
- **My Record Page**: 
  - Body record line chart
  - Exercise radial chart (fat vs muscle)
  - Meal/diary bar chart
- **Column Page**: Browse health-related articles/columns
- **Internationalization (i18n)**: 
  - Japanese (default) and English language support
  - Language switcher in header
  - All UI text is translatable

## QA Requirements Compliance

This implementation meets all requirements from Frontend QA.pdf:

✅ **3 Pages**: Top page, My Record page, Column page  
✅ **Charts/Graphs**: Interactive charts using Recharts (not static images)  
✅ **Font**: Hiragino Kaku Gothic Pro font family  
✅ **Mock Data**: All data implemented as mock/dummy data  
✅ **Navigation**: Interface navigation between pages  
✅ **UI Library**: Material-UI (MUI)  
✅ **Clean Architecture**: Domain, Application, Infrastructure, Presentation layers  

See [QA_COMPLIANCE.md](./QA_COMPLIANCE.md) for detailed compliance information.

## Path Aliases

The project uses path aliases for cleaner imports:

- `@/` - src root
- `@domain/` - domain layer
- `@application/` - application layer
- `@infrastructure/` - infrastructure layer
- `@presentation/` - presentation layer

Example:
```typescript
import { HealthRecord } from '@domain/entities/HealthRecord'
import { GetHealthRecordsUseCase } from '@application/useCases/GetHealthRecordsUseCase'
```

## License

MIT

