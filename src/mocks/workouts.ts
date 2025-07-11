export const mockWorkouts = [
  // === ПРОШЛАЯ НЕДЕЛЯ ===
  {
    id: '1',
    title: 'Грудь и трицепс 1',
    color: '#FF0000',
    startDate: new Date(2025, 2, 18, 10, 0), // 18 марта 2025, 10:00
    endDate: new Date(2025, 2, 18, 10, 50), // Завершена
  },
  {
    id: '2',
    title: 'Спина и бицепс 2',
    color: '#FF0000',
    startDate: new Date(2025, 2, 19, 11, 0), // 19 марта 2025, 11:00
    endDate: null, // Пропущена
  },
  {
    id: '3',
    title: 'Ноги 3',
    color: '#FF0000',
    startDate: new Date(2025, 2, 21, 9, 30), // 21 марта 2025, 9:30
    endDate: new Date(2025, 2, 21, 10, 20), // Завершена
  },

  // === ТЕКУЩАЯ НЕДЕЛЯ ===
  {
    id: '4',
    title: 'Плечи и пресс 4',
    color: '#FF0000',
    startDate: new Date(2025, 2, 25, 18, 0), // 25 марта 2025, 18:00
    endDate: new Date(2025, 2, 25, 18, 40), // Завершена
  },
  {
    id: '5',
    title: 'Грудь и трицепс 5',
    color: '#FF0000',
    startDate: new Date(2025, 2, 26, 19, 0), // 26 марта 2025, 19:00
    endDate: new Date(2025, 2, 26, 19, 45), // 26 марта 2025, 19:45
  },
  {
    id: '6',
    title: 'Спина и бицепс 6',
    color: '#FF0000',
    startDate: new Date(2025, 2, 30, 8, 30), // 28 марта 2025, 8:30
    endDate: new Date(2025, 2, 30, 9, 30), // 28 марта 2025, 8:30
  },

  // === СЛЕДУЮЩАЯ НЕДЕЛЯ (ЗАПЛАНИРОВАННЫЕ) ===
  {
    id: '7',
    title: 'Ноги 7',
    color: '#FF0000',
    startDate: new Date(2025, 3, 1, 10, 0), // 1 апреля 2025, 10:00
    endDate: null,
  },
  {
    id: '8',
    title: 'Плечи и пресс 8',
    color: '#FF0000',
    startDate: new Date(2025, 3, 3, 17, 30), // 3 апреля 2025, 17:30
    endDate: null,
  },
];
