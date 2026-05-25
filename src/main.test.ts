const mockGetAbstractFileByPath = jest.fn()
let mockCodeBlockHandler: (
  source: string,
  el: HTMLElement,
  ctx: { addChild: jest.Mock }
) => Promise<void>

jest.mock('obsidian', () => ({
  Plugin: class {
    app = {
      vault: {
        getAbstractFileByPath: mockGetAbstractFileByPath
      }
    }

    registerMarkdownCodeBlockProcessor(
      _language: string,
      handler: typeof mockCodeBlockHandler
    ): void {
      mockCodeBlockHandler = handler
    }
  },
  TFile: class {},
  normalizePath: jest.fn((_path: string) => 'data/countries.csv'),
  parseYaml: jest.fn(() => ({ source: './data/../data/countries.csv' }))
}), { virtual: true })

jest.mock('./render', () => ({
  TableRenderer: jest.fn(),
  renderErrorPre: jest.fn()
}))

import { normalizePath } from 'obsidian'

import CsvTablePlugin from './main'

describe('CsvTablePlugin', () => {
  test('normalizes the configured source path before looking up the file', async () => {
    const plugin = new CsvTablePlugin({} as any, {} as any)
    await plugin.onload()

    await mockCodeBlockHandler(
      '',
      {} as HTMLElement,
      { addChild: jest.fn() }
    )

    expect(normalizePath).toHaveBeenCalledWith('./data/../data/countries.csv')
    expect(mockGetAbstractFileByPath).toHaveBeenCalledWith('data/countries.csv')
  })
})
