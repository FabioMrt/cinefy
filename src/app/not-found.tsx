"use client";

import { MagnifyingGlass, House } from "@phosphor-icons/react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="flex justify-center">
            <MagnifyingGlass size={64} className="text-foreground-secondary" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-6xl font-bold text-foreground">404</h1>
            <h2 className="text-2xl font-semibold text-foreground">
              Página não encontrada
            </h2>
            <p className="text-foreground-secondary">
              A página que você está procurando não existe ou foi removida.
            </p>
          </div>
          
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-start hover:bg-brand-mid text-white rounded-lg transition-colors"
          >
            <House size={16} />
            Voltar ao Início
          </Link>
        </div>
      </div>
    </div>
  );
}
