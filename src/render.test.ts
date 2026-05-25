jest.mock('obsidian', () => ({
  MarkdownRenderChild: class {
    constructor(_container: HTMLElement) {}
  }
}), { virtual: true })

import { TableRenderer } from './render'

interface ElementOptions {
  text?: string
  cls?: string | string[]
}

class FakeElement {
  children: FakeElement[] = []

  constructor(public tag = 'root', public options?: ElementOptions) {}

  createEl(tag: string, options?: ElementOptions): FakeElement {
    const element = new FakeElement(tag, options)
    this.children.push(element)
    return element
  }
}

describe('render/TableRenderer', () => {
  test('adds the plugin class to rendered tables', async () => {
    const container = new FakeElement()
    const renderer = new TableRenderer(
      ['country'],
      [{ country: 'Colombia' }],
      container as unknown as HTMLElement
    )

    await renderer.render()

    expect(container.children[0].tag).toEqual('table')
    expect(container.children[0].options).toEqual({ cls: 'csv-table' })
  })
})
