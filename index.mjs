import { H3 } from 'h3'

const pattern = 'some:3'

const app = new H3().use(pattern, event => {
  return 'Hello World'
})

const res = await app.fetch(new Request(`http://localhost/${pattern}`))

console.log(await res.text())
