import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Borramos la función de email que no funcionaba para limpiar el código
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Extraemos el id correctamente (esto ya lo tenías bien)
    const { id } = await params;
    const { status } = await request.json()

    // 2. Buscamos el ticket
    const ticket = await prisma.ticket.findUnique({
      where: { id },
    })

    if (!ticket) {
      return NextResponse.json({ error: 'Ticket no encontrado' }, { status: 404 })
    }

    // FIX: Usamos la variable 'id' directamente en lugar de 'params.id'
    // El error "Did you forget to use await" era porque params es una promesa.
    const updatedTicket = await prisma.ticket.update({
      where: { id }, 
      data: { status },
    })

    return NextResponse.json(updatedTicket)
  } catch (error) {
    console.error('Error updating ticket:', error)
    return NextResponse.json({ error: 'Error updating ticket' }, { status: 500 })
  }
}