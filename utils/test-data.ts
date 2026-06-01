export const TEST_USERS = {
  valid: {
    email: 'test@example.com',
    password: 'password',
    option: 'Option 1',
  },
} as const;

export const SMART_TABLE_DATA = {
  existingUserEmail: 'mdo@gmail.com',
  updatedEmail: 'david@gmil.com',
  ageFilteredEmail: 'mp3a2gmail.com',
  ageFilterValues: [19, 30, 40, 200],
} as const;

export const TOOLTIP_DATA = {
  expectedText: 'This is a tooltip',
  buttonPlacement: 'Top',
} as const;

export const THEME_DATA = {
  expectedThemes: ['Light', 'Dark', 'Cosmic', 'Corporate'],
  headerColors: {
    Light: 'rgb(255, 255, 255)',
    Dark: 'rgb(34, 43, 69)',
    Cosmic: 'rgb(50, 50, 89)',
    Corporate: 'rgb(255, 255, 255)',
  } as const,
} as const;

export const TEMPERATURE_DATA = {
  expectedReading: '30 Celsius',
  xOffset: 100,
  yOffset: 100,
} as const;
