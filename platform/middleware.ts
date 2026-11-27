import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { cabinetRoutePrefix, resolveCabinetFromHost } from "@/lib/cabinet";

const INTERNAL_PREFIXES = ["/student", "/teacher", "/admin"] as const;

function isInternalCabinetPath(pathname: string): boolean {
  return INTERNAL_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function middleware(request: NextRequest) {
  const host = request.headers.get("host");
  const cabinet = resolveCabinetFromHost(host);
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    const response = NextResponse.next();
    if (cabinet) response.headers.set("x-botanenok-cabinet", cabinet);
    return response;
  }

  // Прямой заход на внутренние пути без поддомена — только подсказка (см. app/page.tsx).
  if (!cabinet && isInternalCabinetPath(pathname)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!cabinet) {
    return NextResponse.next();
  }

  const prefix = cabinetRoutePrefix(cabinet);

  // Не пускаем на чужой кабинет по внутреннему префиксу (например admin на student-хосте).
  for (const internal of INTERNAL_PREFIXES) {
    if (internal === prefix) continue;
    if (pathname === internal || pathname.startsWith(`${internal}/`)) {
      return new NextResponse("Not Found", { status: 404 });
    }
  }

  if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
    const response = NextResponse.next();
    response.headers.set("x-botanenok-cabinet", cabinet);
    return response;
  }

  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname =
    pathname === "/" ? prefix : `${prefix}${pathname}`;

  const response = NextResponse.rewrite(rewriteUrl);
  response.headers.set("x-botanenok-cabinet", cabinet);
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};