import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-200 p-4">
      <div className="text-center space-y-6 max-w-2xl">
         <Image 
          src="https://tmhus.com/assets/img/logo1.svg" 
          alt="Logo TMH" 
          width={200} 
          height={200}
          className="mx-auto" 
        />
        <h1 className="text-6xl font-bold bg-green-500 bg-clip-text text-transparent">
          Bienvenido
        </h1>
        <p className="text-xl text-muted-foreground">
          Sistema de gestión de productos y menú
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/menu">
            <Button size="lg" variant="default">
              Ver Menú
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline">
              Dashboard Admin
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}