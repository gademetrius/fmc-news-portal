import { NextResponse } from 'next/server';

// This route runs on the server and acts as a proxy to avoid CORS issues.
export async function GET() {
  // Using the correct URL provided by the user.
  const externalApiUrl = "https://painel.hdradios.net/api/Tnpnd05nPT0rWg==";

  try {
    const response = await fetch(externalApiUrl, {
      next: { revalidate: 10 }, // Cache for 10 seconds
    });

    if (!response.ok) {
      return new NextResponse(`Error from external API: ${response.statusText}`, {
        status: response.status,
      });
    }

    const xmlText = await response.text();

    return new NextResponse(xmlText, {
      headers: { 'Content-Type': 'application/xml' },
    });

  } catch (error) {
    // Log critical errors on the server
    console.error('Radio API Route Fetch Error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
