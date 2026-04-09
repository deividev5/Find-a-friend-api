import { FlatCompat } from '@eslint/eslintrc'
import path from 'path'
import { fileURLToPath } from 'url'
import js from '@eslint/js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname, // Isso é essencial para achar o 'standard'
  recommendedConfig: js.configs.recommended,
})

export default [
  {
    ignores: ['node_modules/', 'dist/', 'build/', 'prisma/'],
  },

  // Importa a config da Rocketseat
  ...compat.extends('@rocketseat/eslint-config/node'),

  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: (await import('@typescript-eslint/parser')).default,
      parserOptions: {
        project: './tsconfig.json',
      },
    },
    rules: {
      'camelcase': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'error',
      'no-useless-constructor': 'off',
    },
  },
]