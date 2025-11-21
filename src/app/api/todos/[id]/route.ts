import { NextResponse } from 'next/server';
import { updateTodo, deleteTodo } from '@/lib/database';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const { text, completed } = await request.json();
    const id = parseInt(params.id);
    await updateTodo(id, { text, completed });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update todo' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = parseInt(params.id);
    await deleteTodo(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete todo' }, { status: 500 });
  }
}
