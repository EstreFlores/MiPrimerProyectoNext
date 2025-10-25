"use client"

import { useState, useEffect } from "react"
import { addProduct, getProducts } from "@/feature/product/action/actions"
import { Button } from "@/app/components/ui/button"
import { Input } from "@/app/components/ui/input"
import { Label } from "@/app/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/ui/card"

export default function ProductsPage() {
  const [products, setProducts] = useState<{ name: string; price: string }[]>([])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    const updated = await addProduct(formData)
    setProducts(updated)

    if (form) form.reset()
  }

  useEffect(() => {
    async function fetchProducts() {
      const initial = await getProducts()
      // @ts-ignore
      setProducts(initial)
    }
    fetchProducts()
  }, [])

  return (
  <div className="flex justify-center items-center min-h-screen bg-pink-50 dark:bg-gray-900 transition-colors">
  <Card className="w-[350px] bg-white dark:bg-gray-800 border-pink-300 dark:border-gray-700 shadow-md hover:shadow-pink-200 dark:hover:shadow-gray-700 transition-all">
    <CardHeader className="text-center">
      <CardTitle className="text-pink-600 dark:text-pink-300 text-xl font-bold">
        Agregar Producto
      </CardTitle>
    </CardHeader>

    <CardContent>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-pink-700 dark:text-pink-200 font-medium">
            Nombre
          </Label>
          <Input
            id="name"
            name="name"
            required
            className="border-pink-300 dark:border-gray-600 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:text-white"
          />

          <Label htmlFor="name" className="text-pink-700 dark:text-pink-200 font-medium">
           Precio
          </Label>
         <Input
                id="price"
                name="price"
                type="number"
                required
            className="border-pink-300 dark:border-gray-600 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-700 dark:text-white"
          />
        </div>


            <Button
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold rounded-md transition-all"
            >
              Guardar
            </Button>
          </form>

          <div className="mt-6">
            <h3 className="font-semibold mb-2 text-pink-700">Lista de productos agregados:</h3>
            {products.length === 0 ? (
              <p className="text-sm text-pink-400">No hay productos aún.</p>
            ) : (
              <ul className="space-y-1 text-pink-600">
                {products.map((p, i) => (
                  <li key={i} className="border-b border-pink-100 pb-1">
                    {p.name} : ${p.price}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
