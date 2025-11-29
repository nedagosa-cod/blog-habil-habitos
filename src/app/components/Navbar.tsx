"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 text-xl font-bold text-gray-900 hover:text-gray-700 transition"
          >
            <span>Hábil habitos</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-gray-900 font-medium transition"
            >
              Inicio
            </Link>
            <Link
              href="/habitos"
              className="text-gray-700 hover:text-gray-900 font-medium transition"
            >
              Guía de Hábitos
            </Link>
            <Link
              href="/habitos/oler-bien-siempre"
              className="text-gray-700 hover:text-gray-900 font-medium transition"
            >
              Oler Bien Siempre
            </Link>
            <Link
              href="/habitos#categorias"
              className="px-4 py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Explorar
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-gray-900 font-medium transition py-2"
              >
                Inicio
              </Link>
              <Link
                href="/habitos"
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-gray-900 font-medium transition py-2"
              >
                Guía de Hábitos
              </Link>
              <Link
                href="/habitos/oler-bien-siempre"
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-gray-900 font-medium transition py-2"
              >
                Oler Bien Siempre
              </Link>
              <Link
                href="/habitos#categorias"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition text-center"
              >
                Explorar
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
