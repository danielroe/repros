import { H3 } from "h3"
import { expect, it } from "vitest"

it('works', async () => {
  const h3 = new H3().use('/', () => ({ hello: 'world' }))

  const res = await h3.fetch(new Request('http://localhost/'))
  expect(await res.json()).toStrictEqual({ hello: 'world' })
})
