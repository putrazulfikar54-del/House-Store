import React from 'react';
import './globals.css'; // Pastikan baris ini ada jika Anda pakai Tailwind

export const metadata = {
  title: 'Civil Design Store',
  description: 'Etalase Desain Konstruksi Teknik Sipil',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}