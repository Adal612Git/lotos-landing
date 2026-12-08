# Lotos Technologies — dirección de diseño

**Estado:** primera propuesta implementada en `site/lotostec-editorial`  
**Dominio objetivo:** https://lotostec.com/  
**Formato:** sitio estático, español, mobile-first.

## Intención

Construir una identidad reconocible para un estudio de ingeniería digital. La página debe sentirse dirigida y editada por personas: precisa, cálida, técnica y con criterio. No se busca imitar un trend ni ocultar el uso de herramientas de IA; se busca evitar el lenguaje visual genérico que producen los defaults.

## Dirección: taller editorial de ingeniería

- Papel cálido (`#F2EFE6`) y grafito (`#20211B`) como base.
- Óxido (`#B94731`) para énfasis y acciones.
- Verde musgo (`#4D5C4C`) para notas y acentos secundarios.
- Titulares serif, texto de interfaz sans-serif y anotaciones monoespaciadas.
- Composición editorial asimétrica, líneas finas, numeración y pies de figura.
- Un diagrama técnico SVG original como gesto visual principal.
- Textura de papel muy ligera generada en CSS, sin fondos pesados.
- Mockups explícitamente identificados como esquemas, no como capturas reales.

## Decisiones anti-plantilla

No usar:
- Hero de gradiente morado/azul con ilustración abstracta genérica.
- Tarjetas idénticas en una cuadrícula de tres columnas por defecto.
- Glassmorphism, sombras decorativas, pills por todas partes o bordes redondeados universales.
- Contadores, clientes, testimonios, certificaciones o resultados que no estén verificados.
- Fotografías de stock de oficinas, manos en teclados o imágenes genéricas generadas.
- Texto inflado como “innovación que transforma el futuro”.
- Animaciones que secuestren el scroll o retrasen el acceso al contenido.

Sí usar:
- Copy corto, específico y escrito para explicar qué hacemos.
- Jerarquía tipográfica y alineación consistentes.
- Un solo gesto gráfico memorable, no una colección de efectos.
- Evidencia de proyectos propios con límites de confidencialidad explícitos.
- Microinteracciones discretas y foco de teclado visible.

## Contenido público autorizado para esta primera versión

1. **Relay:** espacio de trabajo de incidentes para soporte y operaciones. Conserva notas originales, permite revisar una copia compartible y exige aprobación humana antes del handoff. El repositorio declara Apache 2.0. La demo RC1 es temporal y no debe confundirse con un SLA de disponibilidad.
2. **LotOS UI:** monorepo de componentes y herramientas de interfaz. Mostrar solo la capa pública; el repositorio separa explícitamente los paquetes Pro y su licencia propietaria. No presentar todo el monorepo como MIT.
3. **Servicios:** web y comercio, software a medida, automatización, IA aplicada e infraestructura.

No se muestran clientes privados, Arvan, datos operativos, credenciales, testimonios ni métricas comerciales sin autorización.

## Accesibilidad y rendimiento

- HTML semántico, navegación por teclado y enlace para saltar al contenido.
- Estados de foco visibles y contraste legible.
- Diseño adaptable hasta 320 px, sin scroll horizontal.
- Respeto a `prefers-reduced-motion`.
- Sin fuentes, bibliotecas JS, imágenes externas ni rastreadores de terceros.
- Objetivos de Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms y CLS ≤ 0.1, medidos en campo al tener tráfico suficiente.
- El contenido importante existe como texto HTML, no dentro de imágenes o canvas.

## Investigación y referencias

- Webflow, “8 web design trends to watch in 2026”: identidad visual propia, efectos propietarios, artesanía visual y brevedad de copy. https://webflow.com/blog/web-design-trends-2026
- Bubble, “Web Design Trends 2026”: textura táctil, composición modular con jerarquía, riesgos de imágenes genéricas y recomendación de un solo gesto distintivo. https://bubble.io/blog/web-design-trends/
- Nielsen Norman Group, “Good Visual Design, Explained”: grillas, sistema tipográfico, paleta estratégica e imágenes con propósito. https://www.nngroup.com/articles/good-visual-design/
- Nielsen Norman Group, “5 Principles of Visual Design in UX”: escala, jerarquía, balance, contraste y Gestalt. https://www.nngroup.com/articles/principles-visual-design/
- W3C WAI, técnica C39: respetar `prefers-reduced-motion`. https://www.w3.org/WAI/WCAG22/Techniques/css/C39
- Google Search Central, SEO Starter Guide: títulos descriptivos, contenido útil y estructura semántica. https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Central, Core Web Vitals: LCP, INP y CLS. https://developers.google.com/search/docs/appearance/core-web-vitals

## Pendiente de revisión humana

- Sustituir o aprobar el símbolo provisional de loto con los bocetos originales de Ricardo.
- Confirmar el nombre legal y la forma de presentar la empresa.
- Confirmar que Ian y Ricardo aprueban el texto comercial.
- Revisar la disponibilidad de la demo temporal de Relay antes de cada presentación.
- Probar visualmente en dispositivos reales, lector de pantalla y zoom al 200%.
- Configurar HTTPS y DNS en Hostinger por separado. Este repositorio no modifica infraestructura.
