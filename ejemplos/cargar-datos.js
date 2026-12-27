// Carga datos de ejemplo en el backend local, para probar la app. Se ejecuta con: npm run ejemplos
//
// Usa la misma API que la app. Se puede repetir: lo que ya existe no se modifica ni se duplica.
import { readFile } from 'node:fs/promises'
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'

// Fija a propósito: los datos inventados son solo para la base local.
const API_URL = 'http://localhost:5261'
const REASON = 'Datos de ejemplo'

let token = null

async function request(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(API_URL + path, { method, headers, body: JSON.stringify(body), redirect: 'manual' })
  } catch {
    throw new Error(`No se pudo conectar con ${API_URL}. Revisá que el backend esté encendido.`)
  }

  if (response.status >= 300 && response.status < 400) {
    throw new Error('El backend está redirigiendo a HTTPS. Levantalo con el perfil http.')
  }
  const text = await response.text()
  const data = text ? JSON.parse(text) : null
  if (!response.ok) throw new Error(data?.detail ?? `El backend respondió ${response.status} en ${path}.`)
  return data
}

const post = (path, body) => request(path, { method: 'POST', body })
const put = (path, body) => request(path, { method: 'PUT', body })

async function askCredentials() {
  // La contraseña no se muestra al escribirla.
  let isHidden = false
  const output = new Writable({
    write(chunk, encoding, done) {
      if (!isHidden) process.stdout.write(chunk, encoding)
      done()
    },
  })
  const terminal = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY })
  terminal.on('SIGINT', () => process.exit(1)) // Ctrl + C

  const email = await terminal.question('Email del administrador: ')
  process.stdout.write('Contraseña (no se ve al escribir): ')
  isHidden = true
  const password = await terminal.question('')
  terminal.close()
  process.stdout.write('\n')
  return { email: email.trim(), password }
}

/** Crea lo que falta y devuelve todos, en el mismo orden que items. */
async function createMissing({ path, items, isSame, toRequest = (item) => item }) {
  const existing = await request(`${path}?includeInactive=true`)
  const saved = []
  let created = 0
  for (const item of items) {
    let match = existing.find((candidate) => isSame(candidate, item))
    if (!match) {
      match = await post(path, toRequest(item))
      created++
    }
    saved.push(match)
  }
  return { saved, created }
}

async function findProduct(internalCode) {
  const { items } = await request(`/api/product?includeInactive=true&pageSize=100&search=${internalCode}`)
  return items.find((product) => product.internalCode === internalCode)
}

/** Completa los costos, el precio y el stock que falten, por si una carga anterior quedó a medias. */
async function loadProduct({ costs, salePrice, stock, ...details }, categoryId, supplierIds) {
  const { internalCode, name, unitOfMeasure, minimumStock } = details
  const existing = await findProduct(internalCode)
  if (existing && !existing.isActive) return false

  const product =
    existing ?? (await post('/api/product', { internalCode, name, categoryId, unitOfMeasure, minimumStock }))
  const pricePath = `/api/price/product/${product.id}`
  const stockPath = `/api/stock/product/${product.id}`

  const prices = await request(pricePath)
  // El primer proveedor queda como preferido.
  for (const { supplier, ...cost } of costs) {
    const supplierId = supplierIds[supplier]
    if (prices.suppliers.some((current) => current.supplierId === supplierId)) continue
    await put(`${pricePath}/supplier/${supplierId}`, { ...cost, reason: REASON })
  }
  if (prices.salePrice === 0) await put(`${pricePath}/sale`, { ...salePrice, reason: REASON })

  const movements = await request(`${stockPath}/movements`)
  if (movements.total === 0) {
    const [mainCost] = costs
    await post(`${stockPath}/entry`, {
      quantity: stock.entry,
      supplierId: mainCost && supplierIds[mainCost.supplier],
      reason: 'Compra de ejemplo',
    })
  }
  if (movements.total < 2 && stock.exit > 0) {
    await post(`${stockPath}/exit`, { quantity: stock.exit, reason: 'Ventas de ejemplo' })
  }
  return !existing
}

async function main() {
  const data = JSON.parse(await readFile(new URL('./datos.json', import.meta.url), 'utf8'))

  console.log(`Se van a cargar datos inventados en ${API_URL}. Tus datos no se modifican.\n`)
  const session = await post('/api/authentication/login', await askCredentials())
  token = session.token

  const categories = await createMissing({
    path: '/api/category',
    items: data.categories,
    isSame: (saved, item) => saved.name === item.name,
  })
  console.log(`Categorías nuevas: ${categories.created} de ${data.categories.length}`)

  const suppliers = await createMissing({
    path: '/api/supplier',
    items: data.suppliers,
    isSame: (saved, item) => saved.cuit === item.cuit,
    toRequest: ({ businessName, cuit, email, phone }) => ({ businessName, cuit, email, phone }),
  })
  console.log(`Proveedores nuevos: ${suppliers.created} de ${data.suppliers.length}`)

  const categoryIds = Object.fromEntries(data.categories.map(({ name }, i) => [name, categories.saved[i].id]))
  const supplierIds = Object.fromEntries(data.suppliers.map(({ key }, i) => [key, suppliers.saved[i].id]))

  let created = 0
  for (const [index, { category, ...product }] of data.products.entries()) {
    try {
      if (await loadProduct(product, categoryIds[category], supplierIds)) created++
    } catch (error) {
      throw new Error(`${product.name}: ${error.message}`)
    }
    if (process.stdout.isTTY) process.stdout.write(`\rProductos revisados: ${index + 1} de ${data.products.length}`)
  }
  if (process.stdout.isTTY) process.stdout.write('\n')
  console.log(`Productos nuevos: ${created} de ${data.products.length}`)
  console.log('\nListo. En la app, buscá «EJ-» en Productos para verlos.')
}

try {
  await main()
} catch (error) {
  console.error(`\nNo se pudo completar la carga. ${error.message}`)
  console.error('Podés volver a ejecutarla: continúa desde donde quedó.')
  process.exitCode = 1
}
