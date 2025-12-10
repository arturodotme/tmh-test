// Endpoint para obtener estadísticas de productos en el dashboard
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Total de productos
    const totalProductos = await prisma.producto.count()

    // Productos por categoría
    const productosPorCategoria = await prisma.categoria.findMany({
      select: {
        nombre: true,
        _count: {
          select: { productos: true }
        }
      }
    })

    // Precio promedio
    const precioPromedio = await prisma.producto.aggregate({
      _avg: {
        precio: true
      }
    })

    return NextResponse.json({
      totalProductos,
      productosPorCategoria: productosPorCategoria.map(cat => ({
        nombre: cat.nombre,
        cantidad: cat._count.productos
      })),
      precioPromedio: precioPromedio._avg.precio || 0
    })
  } catch (error) {
    console.error('Error al obtener estadísticas:', error)
    return NextResponse.json(
      { error: 'Error al obtener estadísticas' },
      { status: 500 }
    )
  }
}