"use client"

import { useState } from "react"
import Image from "next/image"
import { Search, Phone, MessageCircle, User, ChevronRight, Star, MapPin, Clock, Eye, TrendingUp, Users, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

// Datos mock de la demo
const tiendaDemo = {
  nombre: "Panadería Don Luis",
  direccion: "Av. Bernardo O'Higgins 234, Victoria",
  telefono: "+56 9 8765 4321",
  horario: "Lunes a Sábado, 7:00 - 20:00",
  calificacion: 4.8,
  visitas: 1247,
  pedidosMes: 89
}

const productosDemo = [
  {
    id: 1,
    nombre: "Pan Amasado",
    precio: 1500,
    descripcion: "Pan tradicional hecho a mano, horneado cada mañana",
    imagen: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
    destacado: true,
    disponible: true
  },
  {
    id: 2,
    nombre: "Empanadas de Pino",
    precio: 2500,
    descripcion: "Empanadas caseras con carne, cebolla, huevo y aceituna",
    imagen: "https://images.unsplash.com/photo-1604467715878-83e57e8bc129?w=400&h=300&fit=crop",
    destacado: true,
    disponible: true
  },
  {
    id: 3,
    nombre: "Kuchen de Nuez",
    precio: 3500,
    descripcion: "Receta alemana tradicional de la zona",
    imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    destacado: false,
    disponible: true
  },
  {
    id: 4,
    nombre: "Torta Mil Hojas",
    precio: 18000,
    descripcion: "Para 12 personas, preparada con 24 hrs de anticipación",
    imagen: "https://images.unsplash.com/photo-1557925923-33b27f891f88?w=400&h=300&fit=crop",
    destacado: false,
    disponible: false
  }
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(price)
}

export default function DemoPage() {
  const [vista, setVista] = useState<"cliente" | "tienda">("cliente")
  const [productoSeleccionado, setProductoSeleccionado] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background">
      {/* Selector de vista */}
      <div className="sticky top-0 z-50 bg-primary text-primary-foreground">
        <div className="flex items-center justify-center gap-2 p-3">
          <span className="text-sm font-medium opacity-80">Ver como:</span>
          <div className="flex rounded-full bg-primary-foreground/20 p-1">
            <button
              onClick={() => setVista("cliente")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                vista === "cliente" ? "bg-primary-foreground text-primary" : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
            >
              Cliente
            </button>
            <button
              onClick={() => setVista("tienda")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                vista === "tienda" ? "bg-primary-foreground text-primary" : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
            >
              Mi Tienda
            </button>
          </div>
        </div>
      </div>

      {vista === "cliente" ? (
        // VISTA CLIENTE
        <div className="pb-8">
          {/* Header simplificado */}
          <header className="border-b bg-card px-4 py-3">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                Vitrina <span className="text-primary">Victoria</span>
              </h1>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Buscar productos..." className="pl-9" />
              </div>
            </div>
          </header>

          {/* Tienda destacada */}
          <section className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">{tiendaDemo.nombre}</h2>
              <div className="flex items-center gap-1 text-sm text-amber-600">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-medium">{tiendaDemo.calificacion}</span>
              </div>
            </div>
            
            <div className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {tiendaDemo.direccion}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {tiendaDemo.horario}
              </span>
            </div>

            {/* Grid de productos */}
            <div className="grid grid-cols-2 gap-3">
              {productosDemo.map((producto) => (
                <div
                  key={producto.id}
                  onClick={() => setProductoSeleccionado(producto.id)}
                  className={`group cursor-pointer overflow-hidden rounded-xl border bg-card transition-all ${
                    !producto.disponible ? "opacity-60" : "hover:border-primary/30 hover:shadow-md"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={producto.imagen}
                      alt={producto.nombre}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                    {producto.destacado && (
                      <Badge className="absolute left-2 top-2 bg-primary text-xs">
                        Destacado
                      </Badge>
                    )}
                    {!producto.disponible && (
                      <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                        <span className="text-sm font-medium text-muted-foreground">Agotado</span>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-foreground line-clamp-1">{producto.nombre}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{producto.descripcion}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-lg font-semibold text-primary">{formatPrice(producto.precio)}</span>
                      {producto.disponible && (
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Modal de producto */}
          {productoSeleccionado && (
            <div 
              className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4"
              onClick={() => setProductoSeleccionado(null)}
            >
              <div 
                className="w-full max-w-lg rounded-t-2xl bg-card p-6"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const producto = productosDemo.find(p => p.id === productoSeleccionado)!
                  return (
                    <>
                      <div className="mb-4 flex items-start gap-4">
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                          <Image src={producto.imagen} alt={producto.nombre} fill className="object-cover" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground">{producto.nombre}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{producto.descripcion}</p>
                          <p className="mt-2 text-2xl font-bold text-primary">{formatPrice(producto.precio)}</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Button className="flex-1 gap-2" size="lg">
                          <MessageCircle className="h-5 w-5" />
                          WhatsApp
                        </Button>
                        <Button variant="outline" className="flex-1 gap-2" size="lg">
                          <Phone className="h-5 w-5" />
                          Llamar
                        </Button>
                      </div>
                      <p className="mt-3 text-center text-xs text-muted-foreground">
                        Contacta directamente a {tiendaDemo.nombre}
                      </p>
                    </>
                  )
                })()}
              </div>
            </div>
          )}
        </div>
      ) : (
        // VISTA TIENDA (Panel de administración)
        <div className="pb-8">
          {/* Header tienda */}
          <header className="border-b bg-card px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">{tiendaDemo.nombre}</h1>
                <p className="text-sm text-muted-foreground">Panel de tu vitrina</p>
              </div>
            </div>
          </header>

          {/* Estadísticas */}
          <section className="p-4">
            <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Este mes
            </h2>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border bg-card p-4 text-center">
                <Eye className="mx-auto mb-2 h-6 w-6 text-primary" />
                <p className="text-2xl font-bold text-foreground">{tiendaDemo.visitas.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Visitas</p>
              </div>
              <div className="rounded-xl border bg-card p-4 text-center">
                <TrendingUp className="mx-auto mb-2 h-6 w-6 text-green-600" />
                <p className="text-2xl font-bold text-foreground">{tiendaDemo.pedidosMes}</p>
                <p className="text-xs text-muted-foreground">Contactos</p>
              </div>
              <div className="rounded-xl border bg-card p-4 text-center">
                <Users className="mx-auto mb-2 h-6 w-6 text-amber-600" />
                <p className="text-2xl font-bold text-foreground">{tiendaDemo.calificacion}</p>
                <p className="text-xs text-muted-foreground">Calificación</p>
              </div>
            </div>
          </section>

          {/* Mis productos */}
          <section className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Mis productos
              </h2>
              <Button size="sm" className="gap-1">
                <span className="text-lg leading-none">+</span>
                Agregar
              </Button>
            </div>
            
            <div className="space-y-3">
              {productosDemo.map((producto) => (
                <div
                  key={producto.id}
                  className="flex items-center gap-3 rounded-xl border bg-card p-3"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                    <Image src={producto.imagen} alt={producto.nombre} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground truncate">{producto.nombre}</h3>
                      {producto.destacado && (
                        <Badge variant="secondary" className="shrink-0 text-xs">Destacado</Badge>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-primary">{formatPrice(producto.precio)}</p>
                    <p className={`text-xs ${producto.disponible ? "text-green-600" : "text-destructive"}`}>
                      {producto.disponible ? "Disponible" : "Agotado"}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </div>
              ))}
            </div>
          </section>

          {/* Beneficios */}
          <section className="mx-4 rounded-xl bg-primary/5 p-4">
            <h3 className="mb-3 font-semibold text-foreground">Beneficios de tu vitrina</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-primary">•</span>
                Los clientes te contactan directo por WhatsApp o llamada
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-primary">•</span>
                Sin comisiones por venta, tú manejas todo
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-primary">•</span>
                Apareces en búsquedas de Victoria y alrededores
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-primary">•</span>
                Estadísticas de visitas y contactos cada mes
              </li>
            </ul>
          </section>
        </div>
      )}

      {/* Footer demo */}
      <div className="fixed bottom-0 left-0 right-0 border-t bg-card/95 p-3 text-center backdrop-blur">
        <p className="text-sm text-muted-foreground">
          Demo interactiva de <span className="font-semibold text-primary">Vitrina Victoria</span>
        </p>
      </div>
    </div>
  )
}
