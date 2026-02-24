import { HealthRecordRepository } from '@domain/repositories/HealthRecordRepository'
import { HealthRecord, Column, Recommendation } from '@domain/entities/HealthRecord'

// Base path for mock images. Put corresponding files under `public/images`.
const IMAGE_BASE_PATH = '/images'

export class HealthRecordRepositoryImpl implements HealthRecordRepository {
  async getHealthRecords(): Promise<HealthRecord[]> {
    // Mock data - in real app, this would fetch from API
    return [
      {
        id: '1',
        type: 'meal',
        title: '05.21.Morning',
        imageUrl: `${IMAGE_BASE_PATH}/m01.jpg`,
        date: new Date('2024-05-21'),
        tags: ['Morning'],
      },
      {
        id: '2',
        type: 'meal',
        title: '05.21.Lunch',
        imageUrl: `${IMAGE_BASE_PATH}/m02.jpg`,
        date: new Date('2024-05-21'),
        tags: ['Lunch'],
      },
      {
        id: '3',
        type: 'meal',
        title: '05.21.Dinner',
        imageUrl: `${IMAGE_BASE_PATH}/m03.jpg`,
        date: new Date('2024-05-21'),
        tags: ['Dinner'],
      },
      {
        id: '4',
        type: 'exercise',
        title: '05.21.Snack',
        imageUrl: `${IMAGE_BASE_PATH}/l01.jpg`,
        date: new Date('2024-05-21'),
        tags: ['Snack'],
      },
      {
        id: '5',
        type: 'exercise',
        title: '05.20.Morning',
        imageUrl: `${IMAGE_BASE_PATH}/l02.jpg`,
        date: new Date('2024-05-20'),
        tags: ['Morning'],
      },
      {
        id: '6',
        type: 'exercise',
        title: '05.20.Lunch',
        imageUrl: `${IMAGE_BASE_PATH}/l03.jpg`,
        date: new Date('2024-05-20'),
        tags: ['Lunch'],
      },
      {
        id: '7',
        type: 'diary',
        title: '05.19.Morning',
        imageUrl: `${IMAGE_BASE_PATH}/d01.jpg`,
        date: new Date('2024-05-19'),
        tags: ['Morning'],
      },
      {
        id: '8',
        type: 'diary',
        title: '05.19.Lunch',
        imageUrl: `${IMAGE_BASE_PATH}/d02.jpg`,
        date: new Date('2024-05-19'),
        tags: ['Lunch'],
      },
    ]
  }

  async getHealthRecordById(id: string): Promise<HealthRecord | null> {
    const records = await this.getHealthRecords()
    return records.find((r) => r.id === id) || null
  }

  async getColumns(): Promise<Column[]> {
    // Mock data based on column images
    return [
      {
        id: '1',
        title: '2021.05.21 23:25',
        description: '魚を食べると頭が良くなる？魚を食べると頭が良くなるという話を科学的に説明します。',
        imageUrl: `${IMAGE_BASE_PATH}/column-1.jpg`,
        date: new Date('2021-05-21'),
        tags: ['魚料理', '和食', 'DHA'],
      },
      {
        id: '2',
        title: '2021.05.21 23:25',
        description: '魚を食べると頭が良くなる？魚を食べると頭が良くなるという話を科学的に説明します。',
        imageUrl: `${IMAGE_BASE_PATH}/column-2.jpg`,
        date: new Date('2021-05-21'),
        tags: ['魚料理', '和食', 'DHA'],
      },
      {
        id: '3',
        title: '2021.05.21 23:25',
        description: '魚を食べると頭が良くなる？魚を食べると頭が良くなるという話を科学的に説明します。',
        imageUrl: `${IMAGE_BASE_PATH}/column-3.jpg`,
        date: new Date('2021-05-21'),
        tags: ['魚料理', '和食', 'DHA'],
      },
      {
        id: '4',
        title: '2021.05.21 23:25',
        description: '魚を食べると頭が良くなる？魚を食べると頭が良くなるという話を科学的に説明します。',
        imageUrl: `${IMAGE_BASE_PATH}/column-4.jpg`,
        date: new Date('2021-05-21'),
        tags: ['魚料理', '和食', 'DHA'],
      },
      {
        id: '5',
        title: '2021.05.21 23:25',
        description: '魚を食べると頭が良くなる？魚を食べると頭が良くなるという話を科学的に説明します。',
        imageUrl: `${IMAGE_BASE_PATH}/column-5.jpg`,
        date: new Date('2021-05-21'),
        tags: ['魚料理', '和食', 'DHA'],
      },
      {
        id: '6',
        title: '2021.05.21 23:25',
        description: '魚を食べると頭が良くなる？魚を食べると頭が良くなるという話を科学的に説明します。',
        imageUrl: `${IMAGE_BASE_PATH}/column-6.jpg`,
        date: new Date('2021-05-21'),
        tags: ['魚料理', '和食', 'DHA'],
      },
      {
        id: '7',
        title: '2021.05.21 23:25',
        description: '魚を食べると頭が良くなる？魚を食べると頭が良くなるという話を科学的に説明します。',
        imageUrl: `${IMAGE_BASE_PATH}/column-7.jpg`,
        date: new Date('2021-05-21'),
        tags: ['魚料理', '和食', 'DHA'],
      },
      {
        id: '8',
        title: '2021.05.21 23:25',
        description: '魚を食べると頭が良くなる？魚を食べると頭が良くなるという話を科学的に説明します。',
        imageUrl: `${IMAGE_BASE_PATH}/column-8.jpg`,
        date: new Date('2021-05-21'),
        tags: ['魚料理', '和食', 'DHA'],
      },
    ]
  }

  async getRecommendations(): Promise<Recommendation[]> {
    return [
      {
        id: '1',
        title: 'RECOMMENDED COLUMN',
        description: 'オススメ',
        imageUrl: `${IMAGE_BASE_PATH}/MyRecommend-1.jpg`,
      },
      {
        id: '2',
        title: 'RECOMMENDED DIET',
        description: 'ダイエット',
        imageUrl: `${IMAGE_BASE_PATH}/MyRecommend-2.jpg`,
      },
      {
        id: '3',
        title: 'RECOMMENDED BEAUTY',
        description: '美容',
        imageUrl: `${IMAGE_BASE_PATH}/MyRecommend-3.jpg`,
      },
    ]
  }
}

