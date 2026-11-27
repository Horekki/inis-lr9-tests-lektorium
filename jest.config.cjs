// Unit-тесты в jsdom; e2e/ гоняет Playwright, Jest его не трогает
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testPathIgnorePatterns: ['/node_modules/', '/e2e/'],
  // Картинки и стили в тестах не нужны — подменяем заглушками
  moduleNameMapper: {
    '\\.(svg|png|jpg)$': '<rootDir>/test/fileMock.cjs',
    '\\.css$': '<rootDir>/test/fileMock.cjs',
  },
}
