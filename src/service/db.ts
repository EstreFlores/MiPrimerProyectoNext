export default function DB() {}

// Simulamos una "base de datos" en memoria
const productsDB: { name: string; price: string }[] = []

DB.prototype.addProduct = async (formData: FormData) => {
  const name = formData.get("name") as string
  const price = formData.get("price") as string

  // Simulamos una pequeña espera, como si se guardara en un servidor
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Agregar producto al array temporal
  productsDB.push({ name, price })

  console.log("Producto agregado:", { name, price })
  return productsDB
}

DB.prototype.getProducts = async () => {
  // Simulamos como si obtuviéra los datos de una API
  await new Promise((resolve) => setTimeout(resolve, 500))

  console.log("Obteniendo productos desde la base de datos...")
  return productsDB
}
