import { DynamicLoadingPage } from '../pages/DynamicLoadingPage'
const dl = new DynamicLoadingPage()

describe('Dynamic Loading (POM)', () => {
  it('Example 1', () => {
    dl.visitExample(1)
    dl.clickStart()
    dl.assertHelloWorld()
  })

  it('Example 2', () => {
    dl.visitExample(2)
    dl.clickStart()
    dl.assertHelloWorld()
  })
})
