// Modelos/interfaces de los modelos
export interface Categoria {
  id: string
  nombre: string
  createdAt?: Date
  updatedAt?: Date
}

export interface Producto {
  id: string
  nombre: string
  precio: number
  descripcion?: string | null
  imagenUrl?: string | null
  categoriaId: string
  categoria?: Categoria
  createdAt?: Date
  updatedAt?: Date
}

export interface Stats {
  totalProductos: number
  productosPorCategoria: Array<{ nombre: string; cantidad: number }>
  precioPromedio: number
}

// Props de componentes
export interface StatsCardsProps {
  stats: Stats
}

export interface ProductosTableProps {
  productos: Producto[]
  onEdit: (producto: Producto) => void
  onDelete: () => void
}

export interface ProductoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  producto?: Producto
  categorias: Categoria[]
  onSave: () => void
}