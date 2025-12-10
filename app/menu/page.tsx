//Pagina publica del menú
"use client"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import type { Producto, Categoria } from "@/types"

export default function MenuPage() {
  // states para los productos, categorías, categoría seleccionada y carga
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Cuando se monte el componente, fetcheamos la data de los endpoints y seteamos los states de productos y categorías
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productosRes, categoriasRes] = await Promise.all([
          fetch('/api/productos'),
          fetch('/api/categorias')
        ])

        if (productosRes.ok) {
          const productosData = await productosRes.json()
          setProductos(productosData)
        }

        if (categoriasRes.ok) {
          const categoriasData = await categoriasRes.json()
          setCategorias(categoriasData)
        }
      } catch (error) {
        console.error('Error al cargar datos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  //hacer filrado de productos segun la categoria seleccionada
  const productosFiltrados = categoriaSeleccionada ? productos.filter(p => p.categoriaId === categoriaSeleccionada) : productos

  //loader
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-white border-b shadow-sm">
        <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-center">Menú</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Link href="/">
          <Button variant="outline" size="sm">
            Volver al inicio
          </Button>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button
              variant={categoriaSeleccionada === null ? "default" : "outline"}
              onClick={() => setCategoriaSeleccionada(null)}
            >
              Todos ({productos.length})
            </Button>
            {categorias.map((categoria) => {
              const count = productos.filter(p => p.categoriaId === categoria.id).length
              return (
                <Button
                  key={categoria.id}
                  variant={categoriaSeleccionada === categoria.id ? "default" : "outline"}
                  onClick={() => setCategoriaSeleccionada(categoria.id)}
                >
                  {categoria.nombre} ({count})
                </Button>
              )
            })}
          </div>
        </div>

        {productosFiltrados.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No hay productos en esta categoría
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productosFiltrados.map((producto) => (
              <Card key={producto.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  {producto.imagenUrl ? (
                    <div className="h-20 w-auto">
                      <Image
                        src={producto.imagenUrl}
                        alt={producto.nombre}
                        height={200}
                        width={200}
                        className="h-48 mx-auto"
                      />
                    </div>
                  ) : (
                    <div className="h-48 w-full bg-slate-200 flex items-center justify-center">
                      <span className="text-slate-400">Sin imagen</span>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="p-4 bg-white mt-22">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl">{producto.nombre}</CardTitle>
                    <Badge variant="secondary">{producto.categoria?.nombre}</Badge>
                  </div>
                  <div>
                    {producto.descripcion && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {producto.descripcion}
                    </p>
                  )}
                  <span className="text-2xl font-bold text-primary flex justify-end mt-2">
                      ${producto.precio.toFixed(2)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}