import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'

// Obtener todos los productos con su categoría
export async function GET() {
  try {
    const productos = await prisma.producto.findMany({
      include: {
        categoria: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })
    return NextResponse.json(productos)
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener productos' },
      { status: 500 }
    )
  }
}

// Crear un producto
export async function POST(request: Request) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    
    const producto = await prisma.producto.create({
      data: {
        nombre: body.nombre,
        precio: parseFloat(body.precio),
        descripcion: body.descripcion || null,
        imagenUrl: body.imagenUrl || null,
        categoriaId: body.categoriaId,
      },
      include: {
        categoria: true
      }
    })
    
    return NextResponse.json(producto, { status: 201 })
  } catch (error) {
    console.error('Error al crear producto:', error)
    return NextResponse.json(
      { error: 'Error al crear producto' },
      { status: 500 }
    )
  }
}