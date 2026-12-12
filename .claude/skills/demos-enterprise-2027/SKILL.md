---
name: demos-enterprise-2027
description: Diseña, construye y mantiene demos comerciales de Neurobaeza (demo-neurobaeza y cualquier demo nueva) con el estándar 2026-2027: concisas, robustas, escalables y autoactualizables. Úsela al crear, revisar o actualizar una demo, un sandbox de prospecto, un recorrido guiado o la página de registro de demostración.
---

# Demos enterprise 2026-2027

Una demo vende en los primeros 90 segundos y se cae por un dato vacío. Objetivo: **valor visible rápido, cero fallos, cero mantenimiento manual**.

## Los 4 tipos de demo que funcionan hoy (use en este orden)
1. **Sandbox autoservicio por prospecto** (product-led): registro → tenant demo aislado con datos sintéticos → acceso inmediato. Caduca a los 14 días. Es el estándar B2B SaaS.
2. **Recorrido guiado interactivo** (tour sobre la app real, 5-7 pasos): radicar → validar con IA/OCR → tablero → reporte. Sin registro, embebible en web y correo.
3. **Demo "con sus datos"**: el prospecto sube un CSV de su nómina/incapacidades (anonimizado) y ve su propio tablero de costos y días perdidos. Es la que más cierra en empresas de 8.000+.
4. **Video corto asíncrono** (≤ 2 min) generado del mismo guion, para el directivo que no entra a la plataforma.

Tendencias que deben estar visibles: copiloto IA (lectura automática del soporte médico y detección de inconsistencias), cálculo de ROI en vivo, cumplimiento (Ley 1581, auditoría inmutable), móvil primero (radicar por WhatsApp/celular), multi-tenant con marca del cliente.

## Estructura del repositorio de una demo
```
src/
  config/demo.config.ts   # ÚNICA fuente: features, rangos, textos, flags, versión
  config/env.ts           # VITE_API_BASE, VITE_ENV — nunca URLs en código
  api/client.ts           # fetch con timeout, reintento, Idempotency-Key
  api/schemas.ts          # Zod: mismo contrato que el backend
  features/registro/      # formulario + validación (NIT, correo corporativo)
  features/tour/          # pasos del recorrido guiado (datos, no código)
  features/roi/           # calculadora ROI
  components/ui/          # tokens del design system compartido
  pages/                  # rutas con code splitting
tests/e2e/demo.spec.ts    # Playwright: registro → acceso → recorrido
```
Backend: `POST /api/v1/demo/solicitudes` (idempotente) → worker crea tenant demo + semilla de datos sintéticos → correo/WhatsApp con acceso → job nocturno purga tenants vencidos.

## Reglas de robustez
- Datos sintéticos realistas y deterministas (semilla fija), nunca datos reales de salud.
- Modo degradado: si la API falla, el tour y la calculadora siguen funcionando con datos locales.
- Estados de carga, vacío y error diseñados; textos con `vocabulario-empresarial-formal`.
- Rate limit y captcha invisible en el registro; correo corporativo obligatorio.
- Core Web Vitals verdes, WCAG 2.2 AA, móvil primero.

## Autoactualización (que no envejezca)
- `demo.config.ts` se genera o valida contra el backend (`GET /api/v1/features`): una función nueva en producción aparece en la demo sin tocar código.
- CI en cada push: lint + build + Playwright contra el preview de Vercel; prueba programada diaria (smoke) contra producción.
- Revisión trimestral de tendencias: actualizar FEATURES, guion del tour y video; registrar la fecha en `demo.config.ts` (`ultimaRevision`).
- Medir: tasa registro→acceso, % que completa el tour, tiempo hasta primer valor, demos→reunión. Eliminar el paso con más abandono.

## Checklist antes de dar por terminada una demo
- [ ] Sin URLs ni textos de negocio hardcodeados fuera de `config/`.
- [ ] Contrato validado con Zod y alineado con el backend (skill `sincronizacion-ecosistema-demo`).
- [ ] E2E verde y modo degradado probado.
- [ ] Rangos y mensajes orientados a empresas grandes.
- [ ] `npm run build` y `npm run lint` sin errores.
