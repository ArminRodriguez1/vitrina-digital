'use client';

import { useState } from 'react';
import { Phone, MessageCircle, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/api';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [showContact, setShowContact] = useState(false);

  const whatsappNumber = product.contact_whatsapp || '56912345678';
  const phoneNumber = product.contact_phone || whatsappNumber;
  
  const whatsappMessage = encodeURIComponent(
    `Hola! Vi "${product.title}" en Vitrina Victoria y me interesa. Precio: $${product.price.toLocaleString('es-CL')}`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <article className="group relative bg-card rounded-lg overflow-hidden border border-border/40 hover:border-border transition-colors">
      {/* Image */}
      <div className="aspect-[4/3] bg-muted overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
            <span className="text-4xl font-light text-muted-foreground/30">
              {product.title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-medium text-foreground leading-tight line-clamp-1">
            {product.title}
          </h3>
          <span className="text-primary font-semibold whitespace-nowrap">
            ${product.price.toLocaleString('es-CL')}
          </span>
        </div>
        
        <p className="text-xs text-muted-foreground mb-3">
          {product.store_name}
        </p>

        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {product.description}
          </p>
        )}

        {/* Contact Actions */}
        {!showContact ? (
          <Button 
            onClick={() => setShowContact(true)}
            variant="outline"
            size="sm"
            className="w-full justify-between text-muted-foreground hover:text-foreground"
          >
            Consultar
            <ChevronRight className="w-4 h-4" />
          </Button>
        ) : (
          <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Contactar al vendedor</span>
              <button 
                onClick={() => setShowContact(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
            <div className="flex gap-2">
              <Button 
                asChild
                size="sm"
                className="flex-1 bg-[#25D366] hover:bg-[#22c55e] text-white"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-1.5" />
                  WhatsApp
                </a>
              </Button>
              <Button 
                asChild
                variant="outline"
                size="sm"
                className="flex-1"
              >
                <a href={`tel:${phoneNumber}`}>
                  <Phone className="w-4 h-4 mr-1.5" />
                  Llamar
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
