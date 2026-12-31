import { describe, expect, it } from 'vitest'
import prettier from 'prettier'

describe('prettier ignore rules', () => {
  it('ignores pnpm-lock.yaml so pnpm owns the lockfile format', async () => {
    const info = await prettier.getFileInfo('pnpm-lock.yaml', {
      ignorePath: '.prettierignore',
    })
    expect(info.ignored).toBe(true)
  })
})
