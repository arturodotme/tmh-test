// Componente para los stats de los productos
"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { StatsCardsProps } from "@/types"

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Total de Productos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div>
            <p className="text-2xl font-bold">{stats.totalProductos}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Productos registrados
            </p>
            </div>
            <div>
              <div className="text-2xl font-bold">
                ${stats.precioPromedio.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Precio promedio
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Por Categoría
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {stats.productosPorCategoria.map((cat) => (
              <div key={cat.nombre} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{cat.nombre}:</span>
                <span className="font-medium">{cat.cantidad}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}