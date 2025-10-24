
"use server"

import DB from "@/service/db"

    // @ts-ignore

const db = new DB()

export async function addProduct(formData: FormData) {
  return await db.addProduct(formData)
}

export async function getProducts() {
  return await db.getProducts()
}
