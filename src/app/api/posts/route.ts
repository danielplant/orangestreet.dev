import { NextResponse } from 'next/server';
import { getAllPostSummaries } from '@/lib/posts';

export async function GET() {
  const posts = getAllPostSummaries();
  
  return NextResponse.json({
    posts,
    total: posts.length,
    generated: new Date().toISOString(),
  });
}
