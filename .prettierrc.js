module.exports = {
  semi: true,
  trailingComma: 'es5',
  singleQuote: true,
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  endOfLine: 'auto',
  arrowParens: 'avoid',
  importOrder: [
    '^react',
    '^next',
    '^@/lib/(.*)$',
    '^@/components/(.*)$',
    '^@/features/(.*)$',
    '^@/hooks/(.*)$',
    '^@/store/(.*)$',
    '^@/types/(.*)$',
    '^@/utils/(.*)$',
    '^@/constants/(.*)$',
    '^@/(.*)$',
    '^[./]'
  ],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  plugins: [
    '@trivago/prettier-plugin-sort-imports',
    'prettier-plugin-tailwindcss'
  ]
};
