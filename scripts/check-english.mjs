#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { extname } from 'node:path'

const extensions = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.md',
  '.json',
  '.yml',
  '.yaml',
  '.css',
])
const japanese = /[\u3040-\u30ff\u4e00-\u9fff]/

const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
  .split('\0')
  .filter(Boolean)

let count = 0
for (const file of files) {
  if (!extensions.has(extname(file))) continue
  const lines = readFileSync(file, 'utf8').split('\n')
  lines.forEach((line, index) => {
    if (japanese.test(line)) {
      console.error(`${file}:${index + 1}: ${line.trim()}`)
      count += 1
    }
  })
}

if (count > 0) {
  console.error(
    `Found ${count} line(s) with Japanese text. Write code, comments, and docs in English.`
  )
  process.exit(1)
}

console.log('No Japanese text found in tracked source and docs.')
