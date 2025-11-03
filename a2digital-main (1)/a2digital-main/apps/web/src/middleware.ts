import { HttpStatusCode } from 'axios';
import { notFound } from 'next/navigation';
import { type NextRequest, NextResponse } from 'next/server';
import { ROUTERS } from './schemas/Routes';

const TOKEN = '@A2_TOKEN';
const REFRESH_TOKEN = '@A2_REFRESH_TOKEN';
const baseURL = process.env.NEXT_PUBLIC_API_URL;

function setAuthCookies(res: NextResponse, token: string, refreshToken: string) {
  res.cookies.set(TOKEN, token);
  res.cookies.set(REFRESH_TOKEN, refreshToken);
}

function clearAuthCookies(res: NextResponse) {
  res.cookies.delete(TOKEN);
  res.cookies.delete(REFRESH_TOKEN);
}

async function getUser(token: string) {
  const response = await fetch(`${baseURL}/users/me`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await response.json();

  return { response, data };
}

async function refreshTokenRequest(refreshToken: string) {
  const response = await fetch(`${baseURL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-type': 'application/json; charset=UTF-8' },
    body: JSON.stringify({ refresh_token: refreshToken })
  });
  const data = await response.json();
  return { response, data };
}

async function disconnectToken(token: string) {
  await fetch(`${baseURL}/auth/disconnect`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ token })
  });
}

async function authenticate(tokenParam: string) {
  const response = await fetch(`${baseURL}/auth/authenticate?token=Bearer ${tokenParam}`);
  const data = await response.json();
  return { response, data };
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 🔑 Autenticação inicial
  if (pathname.endsWith('/authenticate')) {
    const tokenParam = request.nextUrl.search.split('=')[1];
    const { response, data } = await authenticate(tokenParam);

    if (response.ok && data) {
      const projectId = searchParams.get('projectId');
      const companyIds = searchParams.getAll('companyId');

      const redirectUrl = projectId
        ? `/pedidos/visualizar/${projectId}`
        : companyIds.length > 0
          ? `${ROUTERS.ORDER.CUSTOMER_LIST}?companyId=${companyIds.join('&companyId=')}`
          : '/';

      const res = NextResponse.redirect(new URL(redirectUrl, request.url));
      setAuthCookies(res, data.token, data.refresh_token);
      return res;
    }

    const res = NextResponse.redirect(new URL('/auth/login', request.url));
    clearAuthCookies(res);
    return res;
  }

  // 🔒 Verificação de token
  let token = request.cookies.get(TOKEN)?.value;
  const refreshToken = request.cookies.get(REFRESH_TOKEN)?.value;

  if (!token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  let { response, data } = await getUser(token);

  // 🔄 Token expirado → tenta refresh
  if (response.status === HttpStatusCode.Unauthorized) {
    const { response: refreshResponse, data: parsedData } = await refreshTokenRequest(
      refreshToken!
    );

    if (refreshResponse.status !== HttpStatusCode.Created) {
      const returnLogin = NextResponse.redirect(new URL('/auth/login', request.url));
      clearAuthCookies(returnLogin);
      await disconnectToken(token);
      return returnLogin;
    }

    const res = NextResponse.redirect(new URL(pathname, request.url));
    setAuthCookies(res, parsedData.token, parsedData.refresh_token);

    token = parsedData.token;
    ({ data } = await getUser(token));

    return res;
  }

  // 🚫 Apenas usuários do tipo A2 podem acessar rotas admin
  if (pathname.startsWith('/admin') && data.type !== 'A2') {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  // 🔎 Regras especiais para VISITOR e OWNER
  const restrictedRoutes = [
    ROUTERS.ORDER.CUSTOMER_LIST,
    ROUTERS.ORDER.CUSTOMER_VIEW,
    ROUTERS.ORDER.CUSTOMER_LIST_REPORT,
    ROUTERS.GOVERNANCE.CUSTOMER_LIST,
    ROUTERS.GOVERNANCE.CUSTOMER_VIEW
  ];

  if (['VISITOR', 'OWNER'].includes(data.role)) {
    const hasAccess = data.hasProjects || data.hasGovernances;

    if (!hasAccess) {
      // ❌ Não tem permissão de acessar essas rotas
      if (restrictedRoutes.includes(pathname as any)) {
        return NextResponse.redirect(new URL('/unauthorized', request.url));
      }
    } else {
      // ✅ Só pode acessar as rotas restritas (OWNER também pode acessar dashboard)
      const allowedRoutes = [];

      if (data.hasProjects) {
        allowedRoutes.push(ROUTERS.ORDER.CUSTOMER_LIST);
        allowedRoutes.push(ROUTERS.ORDER.CUSTOMER_VIEW);
        allowedRoutes.push(ROUTERS.ORDER.CUSTOMER_LIST_REPORT);
      }

      if (data.hasGovernances) {
        allowedRoutes.push(ROUTERS.GOVERNANCE.CUSTOMER_LIST);
        allowedRoutes.push(ROUTERS.GOVERNANCE.CUSTOMER_VIEW);
      }

      if (data.role === 'OWNER') {
        allowedRoutes.push('/');
        allowedRoutes.push('/dashboard');
      }

      if (data.role === 'VISITOR' && pathname === '/') {
        if (data.hasProjects) {
          return NextResponse.redirect(new URL(ROUTERS.ORDER.CUSTOMER_LIST, request.url));
        }

        if (data.hasGovernances) {
          return NextResponse.redirect(new URL(ROUTERS.GOVERNANCE.CUSTOMER_LIST, request.url));
        }
      }

      const isAllowed = allowedRoutes.some((route) => pathname.startsWith(route));

      if (!isAllowed) {
        return NextResponse.redirect(new URL('/unauthorized', request.url));
      }
    }
  }

  if (pathname === '/' || pathname === '/auth/login') {
    if (data.type === 'A2') {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
    if (data.role === 'VISITOR') {
      return NextResponse.redirect(new URL(ROUTERS.ORDER.CUSTOMER_LIST, request.url));
    }
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/admin/:path*',
    '/auth/authenticate',
    '/banners/:path*',
    '/clientes/:path*',
    '/contact',
    '/dashboard/:path*',
    '/governancas/:path*',
    '/licensas/:path*',
    '/notifications',
    '/pedidos/:path*',
    '/prices/:path*',
    '/search'
  ]
};
