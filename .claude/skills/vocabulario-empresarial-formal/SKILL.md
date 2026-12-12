---
name: vocabulario-empresarial-formal
description: Redacta y corrige todo texto visible para clientes, empleados o directivos con un registro empresarial formal en español (Colombia) para la plataforma Neurobaeza de gestión de incapacidades. Úsala SIEMPRE que se escriban o revisen textos de interfaz (botones, títulos, mensajes de error, estados vacíos, tooltips), correos, plantillas de WhatsApp, notificaciones, PDFs, reportes, propuestas comerciales, documentación para clientes o cualquier copy del demo, admin, portal o RopoGemini, aunque el usuario no pida explícitamente "formal".
---

# Vocabulario empresarial formal

Neurobaeza se vende a empresas de 8.000+ empleados: áreas de Gestión Humana, Nómina, SST y Jurídica. Cada texto es la voz de la compañía ante un comité directivo; un tono coloquial o un error ortográfico resta credibilidad comercial y, en temas de incapacidades, puede generar riesgo jurídico.

## Principios
1. **Usted, nunca tú.** Trato de "usted" en todo copy dirigido a usuarios ("Adjunte su certificado", no "Sube tu archivo").
2. **Claro antes que rebuscado.** Formal no significa barroco: frases de ≤ 25 palabras, voz activa, un mensaje por oración.
3. **Precisión normativa.** Use los términos legales correctos (ver glosario). Cite la norma solo cuando aporte (p. ej., Decreto 1427 de 2022).
4. **Neutral e institucional.** Sin emojis, sin signos de exclamación dobles, sin jerga ("ok", "listo", "ups", "chévere"). Se permite un tono cálido y respetuoso.
5. **Ortografía impecable.** Tildes, mayúscula solo inicial en títulos ("Gestión de incapacidades", no "Gestión De Incapacidades"), cifras con separador de miles con punto (8.000) y fechas `dd/mm/aaaa` o "12 de diciembre de 2026".
6. **Inclusivo sin desdoblar.** Prefiera sustantivos colectivos: "el personal", "la persona colaboradora", "el equipo".

## Glosario preferente
| Evite | Use |
|---|---|
| empleado/trabajador (copy externo) | colaborador(a) |
| subir archivo | adjuntar / cargar documento |
| incapacidad aprobada/rechazada | incapacidad validada / no validada (con motivo) |
| mandar | enviar / radicar |
| papeles | documentos soporte |
| la EPS paga | reconocimiento económico por parte de la EPS/ARL |
| error | no fue posible… |
| arreglar | corregir / subsanar |
| jefe | líder / responsable de área |
| plata/cobro | recobro / valor reconocido |
| prueba gratis | periodo de demostración |
| login | inicio de sesión |
| dashboard | tablero de control |

Términos del dominio: radicación, transcripción, prórroga, origen común / laboral, recobro, liquidación, auxilio económico, ARL, EPS, AFP, certificado de incapacidad, días de incapacidad, novedad de nómina.

## Patrones por tipo de texto
- **Botones (CTA):** verbo en infinitivo + objeto. "Radicar incapacidad", "Descargar reporte", "Solicitar demostración".
- **Mensaje de error:** qué pasó + cómo resolverlo, sin culpar. "No fue posible cargar el documento. Verifique que sea PDF de máximo 10 MB e inténtelo nuevamente."
- **Éxito:** confirmación + siguiente paso. "Su incapacidad fue radicada con el número INC-00123. Le notificaremos por correo cada cambio de estado."
- **Estado vacío:** contexto + acción. "Aún no hay incapacidades radicadas en este periodo. Puede radicar la primera desde el botón «Nueva incapacidad»."
- **Correo:** saludo ("Estimado(a) {nombre}:"), propósito en la primera línea, datos en lista, cierre ("Cordialmente,") y firma institucional.
- **WhatsApp:** saludo breve, mensaje en ≤ 3 líneas, sin emojis, identificación de la empresa.

## Ejemplo
Entrada: "Ups! no pudimos subir tu archivo, intenta otra vez 😅"
Salida: "No fue posible cargar el documento. Por favor, inténtelo nuevamente o comuníquese con el área de Gestión Humana."

## Al revisar un repositorio
Busque cadenas visibles (JSX, plantillas de correo, mensajes de API que llegan al usuario) y entregue una tabla `archivo:línea | actual | propuesto`. No cambie identificadores de código, claves de API ni nombres de variables: solo texto visible.
