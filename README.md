# Ruta Paraguaya - TP Final de Interacción Humano-Computadora

Sitio web de turismo interno del Paraguay con **siete secciones**, **registro de usuarios** y **adaptaciones de accesibilidad** para el tamaño del texto y la percepción del color.

**Materia:** 344 - Interacción Humano-Computadora (INFO-385)
**Facultad:** Ciencias y Tecnología · Universidad Autónoma de Asunción
**Profesor:** Juan José Acosta Colman
**Integrantes:** Rodrigo Tomás Angeloni Ramos · Osvaldo Javier Moray · Ronald Adrián Alonso Ñunez

## Sitio publicado

**https://rodrigoangeloni.github.io/ruta-paraguaya/**

Este repositorio publica **únicamente el sitio** (la capa de presentación). El proyecto completo y la documentación se entregan en el aula virtual.

## Secciones

| Sección | Contenido |
|---|---|
| Inicio | Presentación, accesos rápidos y destinos destacados |
| Destinos | 12 destinos con filtro por región, lo imperdible, cómo llegar y mejor época |
| Itinerarios | 3 propuestas con día por día y presupuesto aproximado |
| Gastronomía | 10 platos y bebidas típicas por región |
| Festivales | Calendario de 6 fiestas y eventos |
| Registro | Formulario con validación en el navegador |
| Accesibilidad | Funciones, atajos y criterios WCAG 2.2 AA aplicados |

## Accesibilidad

- **Cuatro tamaños de texto:** 100 %, 112,5 %, 125 % y 150 %, persistentes en `localStorage`.
- **Tres paletas para daltonismo** (deuteranopia, protanopia, tritanopia) basadas en Okabe-Ito, con adaptación de categorías, botones, encabezados y alertas en las 7 secciones.
- **Alto contraste**, **espaciado ampliado** y **reducción de movimiento**.
- Tipografía **Atkinson Hyperlegible** servida localmente.
- El color **nunca es el único portador de información**: cada categoría lleva **color + ícono + texto**.
- Navegación completa con teclado, foco visible, enlace «Saltar al contenido», HTML semántico y texto alternativo.
- Atajos: `Alt + M` (navegación), `Alt + A` (panel de accesibilidad), `Alt + R` (registro), `Esc` (cerrar).

## Registro

El formulario valida en el navegador:

- Nombre y apellido (letras, tildes y ñ).
- Correo con formato válido.
- Contraseña de 8 a 128 caracteres con mayúscula, minúscula, número y símbolo.
- Cédula de identidad paraguaya de 5 a 8 dígitos, con o sin puntos.
- Teléfono paraguayo `+595 9xx xxx xxx` (móvil) o fijo nacional.
- Departamento (17 departamentos + Asunción).
- Fecha de nacimiento (mayor de 18 años).
- Aceptación de términos y aviso de datos (Ley 6534/2020).

Los errores se muestran con un resumen `role="alert"` y enlaces a cada campo. La versión completa del proyecto, con validación de servidor y base SQLite, se entrega en el aula virtual.

## Notas

- Las distancias y los presupuestos son aproximados y sirven como referencia.
- Las fechas de los festivales pueden variar cada año.
- La iconografía es vectorial propia (SVG) y la tipografía Atkinson Hyperlegible se sirve localmente (licencia SIL OFL 1.1).
- Proyecto académico de demostración.
