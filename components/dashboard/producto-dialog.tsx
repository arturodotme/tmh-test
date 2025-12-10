// Componente modal/dialog para crear/editar productos
"use client"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ProductoDialogProps, Producto } from "@/types"

export function ProductoDialog({ open, onOpenChange, producto, categorias, onSave }: ProductoDialogProps) {
  //state del form y del loader
  const [formData, setFormData] = useState<Partial<Producto>>({
    nombre: "",
    precio: 0,
    descripcion: "",
    imagenUrl: "",
    categoriaId: ""
  })
  const [loading, setLoading] = useState(false)

  // cuando el producto o categorias cambien, seteamos el formData
  useEffect(() => {
    // si hay un producto, cargamos sus datos, si no, limpiamos el form
    if (producto) {
      setFormData({
        nombre: producto.nombre,
        precio: producto.precio,
        descripcion: producto.descripcion || "",
        imagenUrl: producto.imagenUrl || "",
        categoriaId: producto.categoriaId
      })
    } else {
      setFormData({
        nombre: "",
        precio: 0,
        descripcion: "",
        imagenUrl: "",
        categoriaId: categorias[0]?.id || ""
      })
    }
  }, [producto, categorias, open]) 

  // handler para el submit del form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // en base si hay o no un id de producto, se defined si es una peticion POST o PUT
      const url = producto?.id ? `/api/productos/${producto.id}` : '/api/productos'
      
      const method = producto?.id ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      // si la respuesta es ok, llama a las funciones que recibe por props
      if (response.ok) {
        onSave()
        onOpenChange(false)
      }
    } catch (error) {
      console.error('Error al guardar producto:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {producto?.id ? 'Editar Producto' : 'Nuevo Producto'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="nombre">Nombre *</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="precio">Precio *</Label>
              <Input
              id="precio"
              type="number"
              value={formData.precio || ""}
              onChange={(e) => setFormData({ ...formData, precio: parseFloat(e.target.value) || 0 })}
              required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="categoria">Categoría *</Label>
              <Select
                value={formData.categoriaId}
                onValueChange={(value) => setFormData({ ...formData, categoriaId: value })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categorias.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                value={formData.descripcion || ""}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="imagenUrl">URL de Imagen</Label>
              <Input
                id="imagenUrl"
                type="url"
                value={formData.imagenUrl || ""}
                onChange={(e) => setFormData({ ...formData, imagenUrl: e.target.value })}
                placeholder="https://cdn.tmh.com/imagen.png"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}