"use client";

import { Warning, ArrowClockwise } from "@phosphor-icons/react";
import { useEffect } from "react";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="flex justify-center">
            <Warning size={64} className="text-red-500" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-foreground">
              Ops! Algo deu errado
            </h1>
            <p className="text-foreground-secondary">
              Encontramos um problema inesperado. Isso pode ser um erro temporário.
            </p>
          </div>
          
          {process.env.NODE_ENV === "development" && (
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 text-left">
              <p className="text-red-400 text-sm font-mono">
                {error.message}
              </p>
            </div>
          )}
          
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-start hover:bg-brand-mid text-white rounded-lg transition-colors"
          >
            <ArrowClockwise size={16} />
            Tentar Novamente
          </button>
        </div>
      </div>
    </div>
  );
}
