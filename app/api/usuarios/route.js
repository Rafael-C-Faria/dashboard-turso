import { NextResponse } from 'next/server';
import { createClient } from '@libsql/client';

export async function GET() {
  try {
    console.log('Conectando ao Turso...');
    console.log('URL:', process.env.TURSO_URL);
    console.log('Token presente:', !!process.env.TURSO_AUTH_TOKEN);

    const client = createClient({
      url: process.env.TURSO_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });

    console.log('Executando query...');
    const result = await client.execute("SELECT * FROM usuarios");
    console.log('Resultado:', result.rows);

    return NextResponse.json(result.rows);

  } catch (error) {
    console.error('Erro completo:', error);
    return NextResponse.json(
      { error: error.message || 'Erro ao conectar com o banco' },
      { status: 500 }
    );
  }
}