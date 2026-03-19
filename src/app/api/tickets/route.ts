import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // FIX BUG 4: Fuga de datos
    // Filtramos directamente por el campo 'companyId' que definiste en tu esquema.
    const tickets = await prisma.ticket.findMany({
      where: {
        companyId: 'TechCorp' 
      },
      orderBy: { 
        createdAt: 'desc' 
      }
    })

    // Esto devuelve un Array [], por lo que el .map() en el frontend funcionará perfecto.
    return NextResponse.json(tickets)
  } catch (error) {
    console.error('Error fetching tickets:', error)
    // Devolvemos un array vacío en caso de error para que el frontend no explote
    return NextResponse.json([], { status: 500 })
  }
}