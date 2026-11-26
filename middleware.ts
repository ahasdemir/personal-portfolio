import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const shortlinks = {
  spotify: 'https://open.spotify.com/user/70itmne002vph0cs64cg4ljhk?si=4937f204e62a4f35',
  github: 'https://github.com/ahasdemir',
  letterboxd: 'https://letterboxd.com/hayiristemiyorm/',
  tse: 'https://onedrive.live.com/:p:/g/personal/13B0658411F1DBDB/IQCsiMPSmXSqTILsF5b2_jG4AcDSPu8SFoFDp4ERPUVLsU8?resid=13B0658411F1DBDB!sd2c388ac74994caa82ec1796f6fe31b8&ithint=file%2Cpptx&e=ka6FgQ&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL3AvYy8xM2IwNjU4NDExZjFkYmRiL0lRQ3NpTVBTbVhTcVRJTHNGNWIyX2pHNEFjRFNQdThTRm9GRHA0RVJQVVZMc1U4P2U9a2E2RmdR',
};

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const shortlink = url.pathname.slice(1); // Remove leading slash

  const destination = shortlinks[shortlink];

  if (destination) {
    return NextResponse.redirect(destination);
  }

  return NextResponse.next(); // Continue to the next handler if no match
}

export const config = {
  matcher: '/:path*', // Apply middleware to all paths
};
