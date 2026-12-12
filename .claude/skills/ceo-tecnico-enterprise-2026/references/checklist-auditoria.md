# Checklist de auditoría enterprise (Neurobaeza)

Marque cada punto como ✅ / ⚠️ / ❌ con evidencia `archivo:línea`.

## Backend
- [ ] Todas las consultas filtran por `tenant_id`
- [ ] Endpoints de listados paginados y con límite máximo
- [ ] Índices en columnas de filtro/orden frecuentes
- [ ] OCR/PDF/correo/WhatsApp ejecutados en workers, no en el request
- [ ] Reintentos idempotentes en integraciones externas
- [ ] Sin secretos en código ni en archivos versionados (`.env`, credenciales)
- [ ] CORS restringido a dominios propios
- [ ] Logs estructurados sin datos sensibles de salud
- [ ] Health/readiness checks
- [ ] Migraciones versionadas

## Frontends
- [ ] URL de API desde variable de entorno, no codificada
- [ ] Manejo de errores y reintentos en llamadas
- [ ] Listas grandes paginadas/virtualizadas
- [ ] Code splitting por ruta
- [ ] Accesibilidad básica (labels, foco, contraste)
- [ ] Textos formales (skill vocabulario-empresarial-formal)
- [ ] Build sin advertencias críticas

## Operación
- [ ] Copias de seguridad automáticas y restauración probada
- [ ] Alertas de errores y latencia
- [ ] Prueba de carga con volumen de 8.000+ colaboradores
