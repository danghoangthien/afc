# Internationalization (i18n) Setup

This application uses **i18next** and **react-i18next** for internationalization with **Japanese (JA)** as the default language.

## Configuration

- **Default Language**: Japanese (`ja`)
- **Supported Languages**: Japanese (`ja`), English (`en`)
- **Language Detection**: Automatically detects from browser/localStorage
- **Language Persistence**: Selected language is saved in localStorage

## Translation Files

Translation files are located in:
```
src/presentation/i18n/locales/
├── ja.json  (Japanese - default)
└── en.json  (English)
```

## Usage in Components

### Basic Usage

```typescript
import { useTranslation } from 'react-i18next'

const MyComponent = () => {
  const { t } = useTranslation()
  
  return (
    <Typography>{t('common.loading')}</Typography>
  )
}
```

### Translation Keys Structure

```json
{
  "common": {
    "loading": "読み込み中...",
    "appName": "HEALTH APP"
  },
  "header": {
    "record": "自分の記録",
    "column": "コラム"
  },
  "home": {
    "bodyRecord": "BODY RECORD",
    "bodyRecordSubtitle": "自分のカラダの記録",
    ...
  }
}
```

## Language Switcher

A language switcher component is available in the header, allowing users to switch between Japanese and English.

## Adding New Translations

1. Add the translation key to both `ja.json` and `en.json`
2. Use `t('key.path')` in your component
3. The translation will automatically update when language changes

## Example: Adding a New Translation

**ja.json:**
```json
{
  "newSection": {
    "title": "新しいタイトル"
  }
}
```

**en.json:**
```json
{
  "newSection": {
    "title": "New Title"
  }
}
```

**Component:**
```typescript
const { t } = useTranslation()
<Typography>{t('newSection.title')}</Typography>
```

## Chart Data Translation

Chart data (month names, labels) are automatically translated based on the current language:

```typescript
const { t } = useTranslation()
const data = [
  { month: t('months.january'), value: 65 },
  { month: t('months.february'), value: 59 },
  // ...
]
```

## Installation

After cloning the repository, install dependencies:

```bash
npm install
```

The i18n packages will be installed:
- `i18next`
- `react-i18next`
- `i18next-browser-languagedetector`

