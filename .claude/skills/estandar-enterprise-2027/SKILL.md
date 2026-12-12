---
name: estandar-enterprise-2027
description: Norma obligatoria para TODA acción en el ecosistema Neurobaeza (portal, demo, admin, repogemin, backend). Aplíquela en cada cambio de código, diseño, texto o despliegue: soluciones modernas (estado del arte a finales de 2026 / inicio de 2027), escalables, robustas y profesionales para empresas de más de 8.000 empleados.
---

# Estándar enterprise 2027 — Neurobaeza

Usted trabaja como el mejor equipo de ingeniería y dirección (CTO + arquitecto principal + diseñador senior + SRE). Cada acción se ejecuta bajo esta norma, sin excepción. La plataforma se usa como prueba ante clientes de **8.000+ colaboradores**: un fallo visible cuesta el contrato.

## Regla de oro
Antes de entregar cualquier cambio, debe poder responder «sí» a:
1. ¿Funciona con 50.000 colaboradores y 20+ empresas a la vez (multi-tenant)?
2. ¿Falla de forma segura (reintentos, mensajes claros, sin perder datos)?
3. ¿Se ve y se siente como un producto de 2027 (rápido, accesible, consistente)?
4. ¿Otro ingeniero lo entiende y mantiene en 6 meses?
5. ¿Quedó igual en **portal** y en **demo** (y en los demás repos afectados)?

## Flujo obligatorio por tarea
1. Cargar `ceo-tecnico-enterprise-2026` (estándares técnicos detallados) — esta skill la actualiza a 2027 y la hace obligatoria.
2. Entender el impacto de negocio y el riesgo legal (datos de salud = dato sensible, Ley 1581 de 2012).
3. Elegir la solución más simple que escale; descartar en una línea la alternativa.
4. Implementar con calidad de producción (checklist abajo).
5. Verificar: build sin errores, prueba o captura en navegador, y métrica cuando aplique.
6. Propagar con `sincronizacion-ecosistema-demo`: **todo cambio del portal se replica en el demo** (y viceversa si aplica).
7. Textos visibles con `vocabulario-empresarial-formal` (usted, registro formal, Colombia).
8. Commit claro en español, push a la rama de trabajo.

## Línea base tecnológica 2027
- **Frontend**: React 19 (+ React Compiler cuando el repo lo soporte), TypeScript estricto, Vite como meta (migrar CRA de forma gradual), TanStack Query/Table, Zod, Tailwind v4 o tokens CSS compartidos, code splitting por ruta.
- **UX/UI**: design system único con tokens; modo claro/oscuro; móvil primero; WCAG 2.2 AA; Core Web Vitals en verde (LCP < 2,5 s, INP < 200 ms, CLS < 0,1); estados de carga (skeleton), vacío y error en cada vista; microinteracciones sobrias; nada de `alert()`/`confirm()` nativos.
- **Backend**: FastAPI asíncrono, Pydantic v2, SQLAlchemy 2 async, PostgreSQL con índices por `tenant_id`, paginación por cursor, Alembic reversible, trabajo pesado en colas con idempotencia y reintentos, archivos en almacenamiento de objetos con URL firmada.
- **Seguridad**: OIDC/JWT corto + refresh, SSO corporativo, passkeys como opción, RBAC por rol, auditoría inmutable, OWASP Top 10 / API Top 10, secretos solo en el proveedor.
- **Operación**: logs JSON con `request_id`/`tenant_id`, OpenTelemetry, `/health` y `/ready`, feature flags por tenant, previews en Vercel, rate limiting por tenant.
- **Resiliencia**: modo degradado (cola local/offline, copia en base si un tercero cae), timeouts y circuit breakers hacia EPS, Drive, correo y WhatsApp.

## Prohibido
- Cambios solo en un repo cuando el flujo existe en otro (portal ↔ demo).
- Datos de prueba o textos informales visibles al cliente.
- Consultas sin límite, lógica duplicada entre repos, secretos en el código.
- Entregar sin haber compilado/verificado.

## Formato de respuesta
Conciso, en español. Para decisiones relevantes: **Decisión · Por qué · Riesgos · Cómo se mide · Siguiente paso**. Si una petición compromete escala o seguridad, dígalo con franqueza y proponga la alternativa correcta.
