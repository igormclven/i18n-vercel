# i18n Lab

Laboratorio autocontenido de internacionalización construido con Next.js 16, App Router, `next-intl`, React 19, Tailwind CSS 4 y TypeScript estricto.

El ejemplo migra el template original de Vercel y añade negociación de idioma, persistencia por cookie, formatos regionales, plurales ICU, soporte RTL, detección honesta de país y compatibilidad con las URL antiguas.

## Stack

- Next.js `16.5.3`
- React y React DOM `19.3.1`
- `next-intl 4.17.5`
- Tailwind CSS `4.3.5`
- TypeScript `7.1.2`
- Node.js `26.15.1` y npm `12.2.3`
- Vitest, Testing Library y Playwright

## Desarrollo

```bash
npm ci
npm run dev
```

La aplicación queda disponible en `http://localhost:3000`.

## Rutas

| Ruta                    | Comportamiento                                   |
| ----------------------- | ------------------------------------------------ |
| `/`                     | Negocia el idioma y redirige a su prefijo.       |
| `/{locale}`             | Página principal localizada.                     |
| `/{locale}/laboratorio` | Simulador de idioma, país y dirección.           |
| `/{locale}/guia`        | Guía de arquitectura y extensión.                |
| `/{locale}/{country}`   | Compatibilidad con las URL del ejemplo original. |
| `/robots.txt`           | Reglas estáticas para crawlers.                  |

Idiomas iniciales: `en`, `es`, `fr`, `zh-Hans`, `ar` y `he`. El idioma por defecto es `en`.

## Reglas de negociación

La precedencia es:

1. Idioma explícito en la URL.
2. Cookie `NEXT_LOCALE`.
3. `Accept-Language`.
4. Inglés por defecto.

Las etiquetas antiguas se normalizan con redirecciones 308. Por ejemplo:

- `/cn/mx` → `/zh-Hans/mx`
- `/es-MX/mx` → `/es/mx`
- `/zh-CN/cn` → `/zh-Hans/cn`

## Detección de país

El país se obtiene, en este orden, de:

1. La URL de compatibilidad.
2. `x-vercel-ip-country`.
3. `cf-ipcountry`.
4. La región de `Accept-Language`.

Si no hay una fuente válida, la interfaz muestra **No detectado**. No se inventa un país. El selector del laboratorio es una simulación local y no modifica la URL.

## Mensajes y fallback

Los catálogos están en `messages/{locale}.json`. Se carga primero inglés como base y después se fusionan las claves del idioma solicitado. Las pruebas verifican que todos los catálogos tengan la misma estructura.

Para añadir un idioma:

1. Añádelo a `src/lib/locale.ts`.
2. Crea `messages/{locale}.json` completo.
3. Define su dirección y moneda en `localeMeta`.
4. Amplía las pruebas de negociación y E2E.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run typecheck
npm run lint
npm run format
npm run format:check
npm test
npm run test:e2e
npm run check
npm run audit
```

`npm run check` ejecuta formato, lint, tipos, pruebas unitarias/componentes y build. Playwright levanta una instancia de producción en el puerto `3109`.

## Configuración opcional

`NEXT_PUBLIC_SITE_URL` permite establecer la base de los metadatos canónicos. Si no se define, se usa `http://localhost:3000`.

No se requieren secretos, base de datos, APIs externas ni servicios de backend. El repositorio no modifica CI ni configuración de despliegue.
