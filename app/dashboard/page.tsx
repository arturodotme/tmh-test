//Dashboard administrativo
"use client"
import { useState, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { ProductosTable } from "@/components/dashboard/productos-table"
import { ProductoDialog } from "@/components/dashboard/producto-dialog"
import { Plus } from "lucide-react"
import { redirect } from "next/navigation"
import type { Producto, Categoria, Stats } from "@/types"
import Image from "next/image"

export default function DashboardPage() {
  // obtenemos la sesión del usuario
  const { data: session, status } = useSession()
  // states para los productos, categorías, estadísticas, diálogo/modal y carga
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [stats, setStats] = useState<Stats>({
    totalProductos: 0,
    productosPorCategoria: [],
    precioPromedio: 0
  })
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProducto, setEditingProducto] = useState<Producto | undefined>()
  const [loading, setLoading] = useState(true)

  // fetcheamos la data de los endpoints y seteamos los states
  const fetchData = async () => {
    try {
      const [productosRes, categoriasRes, statsRes] = await Promise.all([
        fetch('/api/productos'),
        fetch('/api/categorias'),
        fetch('/api/productos/stats')
      ])

      if (productosRes.ok) {
        const productosData = await productosRes.json()
        setProductos(productosData)
      }

      if (categoriasRes.ok) {
        const categoriasData = await categoriasRes.json()
        setCategorias(categoriasData)
      }

      if (statsRes.ok) {
        const statsData = await statsRes.json()
        setStats(statsData)
      }
    } catch (error) {
      console.error('Error al cargar datos:', error)
    } finally {
      setLoading(false)
    }
  }

  // useEffect para hacer fetch a los datos al montar el componente o al cambiar el status de autenticacion del usuario
  useEffect(() => {
    if (status === "authenticated") {
      fetchData()
    }
  }, [status])

  // loader
  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  // redirige a login si no esta autenticado
  if (status === "unauthenticated") {
    redirect("/login")
  }

// handlers para editar, crear y guardar productos
  const handleEdit = (producto: Producto) => {
    setEditingProducto(producto)
    setDialogOpen(true)
  }

  const handleNew = () => {
    setEditingProducto(undefined)
    setDialogOpen(true)
  }

  const handleSave = () => {
    fetchData()
  }
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-4 items-center">
              <Image 
                src="https://tmhus.com/assets/img/logo1.svg" 
                alt="Logo TMH" 
                width={60} 
                height={60}
              />
              <div>
              <h1 className="text-2xl font-bold">Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Usuario: {session?.user?.name}
              </p>
              </div>
            </div>
            <Button onClick={() => signOut({ callbackUrl: "/" })} variant="outline">
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <StatsCards stats={stats} />
        </div>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Productos</CardTitle>
              <Button onClick={handleNew}>
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Producto
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ProductosTable
              productos={productos}
              onEdit={handleEdit}
              onDelete={fetchData}
            />
          </CardContent>
        </Card>
      </div>
      <ProductoDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        producto={editingProducto}
        categorias={categorias}
        onSave={handleSave}
      />
    </div>
  )
}