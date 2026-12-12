---
name: sincronizacion-ecosistema-demo
description: Mantiene conectado y coherente todo el ecosistema Neurobaeza (BACKENDBETATWILEND, admin-neurobaeza, portal-neurobaeza, repogemin y demo-neurobaeza) cada vez que se realiza CUALQUIER cambio. Úsala SIEMPRE tras modificar un endpoint, modelo de datos, flujo, pantalla, texto, marca, variable de entorno o funcionalidad en cualquiera de los repositorios, para propagar el cambio a los demás y actualizar el demo; también cuando el usuario diga "conecta todo", "actualiza el demo", "sincroniza" o "que quede todo enlazado".
---

# Sincronización del ecosistema y del demo

El producto es un solo flujo repartido en cinco repositorios. Un cambio aislado rompe contratos silenciosamente (un campo renombrado en el backend deja al portal mostrando vacíos) y el demo —la vitrina comercial que recorre un prospecto durante 3 horas— queda desactualizado. Por eso ningún cambio se da por terminado hasta propagarlo.

## Mapa del ecosistema
| Repo | Rol | Stack | Dónde mirar |
|---|---|---|---|
| `BACKENDBETATWILEND` | API central, BD, correos, WhatsApp, OCR | FastAPI + SQLAlchemy (Railway) | `app/`, `requirements.txt`, `Procfile` |
| `admin-neurobaeza` | Portal de administración (empresa, usuarios, reportes) | React 18 + Vite + Tailwind (Vercel) | `src/api.js`, `src/pages` |
| `portal-neurobaeza` | Validación y radicación de incapacidades | React 18 (CRA) + React Query | `src/services`, `src/constants` |
| `repogemin` (RopoGemini) | Recepción digital de incapacidades para colaboradores | React 18 (CRA) | `src/services`, `src/tenantBranding.js` |
| `demo-neurobaeza` | Registro de prospectos y acceso de demostración | React 19 + Vite | `src/App.jsx` (`API_BASE`, `FEATURES`) |

Rutas locales: `/home/user/<repo>`. Rama de trabajo: la indicada por la sesión (hoy `claude/gallant-albattani-86aap8`) en todos los repos.

## Procedimiento tras cada cambio
1. **Clasifique el cambio**: contrato de API (ruta, payload, respuesta, códigos), modelo/BD, flujo de negocio, UI/marca/textos, configuración (URLs, env vars, CORS), o funcionalidad nueva.
2. **Busque consumidores** en los cinco repos. Ejemplo para un endpoint:
   ```bash
   cd /home/user && grep -rn --include=*.{js,jsx,ts,tsx,py} -E "<ruta_o_campo>" */src */app 2>/dev/null
   ```
   Revise también URLs base (`API_BASE`, `REACT_APP_*`, `VITE_*`, `.env.production`, `vercel.json`) y orígenes CORS del backend.
3. **Propague**: actualice cada consumidor. Si el contrato cambia de forma incompatible, mantenga compatibilidad hacia atrás (campo antiguo + nuevo, o endpoint versionado `/v2`) hasta que todos los frontends migren: con clientes de 8.000+ empleados no se permite un corte.
4. **Actualice el demo** (`demo-neurobaeza/src/App.jsx`) cuando el cambio afecte lo que ve un prospecto:
   - `FEATURES`: refleje funcionalidades nuevas o renombradas.
   - `RANGOS_EMPLEADOS` y textos comerciales: alineados con el mercado objetivo (empresas grandes).
   - `API_BASE` y payload del registro: idénticos a lo que espera el backend.
   - Textos con la skill `vocabulario-empresarial-formal`.
5. **Verifique**: `npm run build` en cada frontend tocado; en backend, `python -m py_compile` sobre archivos modificados y, si existen, pruebas. Corrija antes de continuar.
6. **Commit coordinado**: un commit por repo con el mismo prefijo y referencia cruzada, p. ej. `feat(sync): campo dias_prorroga en API y consumidores [backend+portal+demo]`. Empuje a la rama de trabajo de cada repo.
7. **Reporte** una tabla final: repo | archivos cambiados | build/prueba | estado del push. Señale lo que quedó pendiente.

## Reglas
- Nunca deje un repo con build roto por un cambio en otro.
- No incluya secretos ni `.env` en commits.
- Si un cambio no requiere propagación, dígalo explícitamente ("revisados los 5 repos: sin consumidores afectados").
