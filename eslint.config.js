import globals from 'globals'
import pluginJs from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import typescriptEslint from 'typescript-eslint'
import tseslint from '@typescript-eslint/eslint-plugin'
import tseslintParser from '@typescript-eslint/parser'

/** @type {import('eslint').Linter.Config[]} */
export default [
  // 指定文件匹配模式 和语言选项
  { files: ['**/*.{js,mjs,cjs}'] }, //["**/*.vue"]

  // 指定全局变量和环境
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parser: tseslintParser,
      ecmaVersion: 'latest', // 使用最新的 ECMAScript 语法
      sourceType: 'module', // 代码是 ECMAScript 模块
    },
    // 启用的插件
    plugins: {
      '@typescript-eslint': tseslint, // TypeScript 规则插件
    },
  },

  // 使用的扩展配置 解析器选项
  pluginJs.configs.recommended,
  ...pluginVue.configs['flat/essential'],

  {
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: {
        parser: typescriptEslint.parser,
      },
    },
  },

  // 自定义规则
  {
    rules: {
      'no-console': 'warn',
      'no-debugger': 'warn', // 警告 debugger 使用
      indent: ['warn', 2], // 缩进使用 2 个空格 而不是 4 个  error
      'linebreak-style': ['warn', 'windows'], // 使用 Unix 风格的换行符
      quotes: ['warn', 'single'], // 使用单引号
      semi: ['warn', 'never'], // 语句末尾不加分号
      'no-unused-vars': 'off', // 关闭未使用变量警告
      '@typescript-eslint/no-unused-vars': 'off', // 关闭未使用变量警告
      'vue/multi-word-component-names': 'off', //Vue 组件的名称应该是多词的，以提高可读性和维护性
      'prettier/prettier': 'error', // 使用 prettier 格式化代码
    },
  },

  // 忽略文件
  {
    ignores: [
      '**/dist',
      './src/main.ts',
      '.vscode',
      '.idea',
      '*.sh',
      '**/node_modules',
      '*.md',
      '*.woff',
      '*.woff',
      '*.ttf',
      'yarn.lock',
      'package-lock.json',
      '/public',
      '/docs',
      '**/output',
      '.husky',
      '.local',
      '/bin',
      'Dockerfile',
    ],
  },
]
