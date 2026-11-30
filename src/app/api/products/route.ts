import { NextResponse } from 'next/server';
import { fetchLiveProducts } from '@/lib/catalog';

export const revalidate = 60;

export async function GET() {
  const products = await fetchLiveProducts();
  return NextResponse.json({ products });
}
