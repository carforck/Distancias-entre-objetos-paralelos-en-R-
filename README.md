# Distancias entre objetos paralelos en R³

Visualizador interactivo 3D para el estudio de **distancias entre objetos paralelos** en el espacio tridimensional, desarrollado como proyecto final de la asignatura **Cálculo de Varias Variables**.

La aplicación calcula y representa visualmente, en tiempo real, cuatro escenarios geométricos clásicos:

1. Distancia de un **punto** a un **plano**.
2. Distancia entre **dos planos paralelos**.
3. Distancia entre **dos rectas paralelas**.
4. Distancia entre una **recta y un plano paralelos** (cuando `v · n = 0`).

Cada cálculo se muestra con su desglose paso a paso, fórmula utilizada, ejemplos rápidos y una escena 3D interactiva (Three.js) con ejes, cuadrícula, etiquetas, vector normal y el segmento perpendicular que materializa la distancia.

---

## 📚 Información académica

| Dato | Valor |
| --- | --- |
| **Materia** | Cálculo de Varias Variables |
| **Código** | BAS_CIEN 3989C3HT3 — 160 |
| **Horario** | 1:00 PM – 3:15 PM |
| **Aula** | Edificio Cedesarrollo · AULSB_F601 |
| **Docente** | William José Arellano De La Haye |

## 👥 Integrantes

- **Jesus Payares**
- **Samuel Falquez**
- **Carlos Carranza**

---

## 🚀 Tecnologías

- **HTML5 + CSS3** (vanilla, sin frameworks)
- **JavaScript** (cálculo vectorial puro en `calculos.js`)
- **Three.js r128** (renderizado 3D vía WebGL)
- **Google Fonts** (Inter + JetBrains Mono)

Es una aplicación **100 % estática**: no requiere backend, base de datos ni proceso de build.

---

## 🖥️ Cómo ejecutarlo en local

### Opción A — Servidor estático con hot reload (recomendado)

```bash
npx live-server --port=5500
```

Esto abre automáticamente `http://localhost:5500` y recarga el navegador cada vez que se modifica `index.html` o `calculos.js`.

### Opción B — Servidor simple con Python

```bash
python -m http.server 8000
```

Y abrir `http://localhost:8000`.

### Opción C — Doble clic

Abrir `index.html` directamente en el navegador (algunos navegadores limitan funcionalidades por CORS, por eso se recomienda alguna opción de servidor).

---

## ☁️ Despliegue en Vercel

El proyecto está configurado para Vercel mediante `vercel.json`. Para publicarlo:

```bash
npm i -g vercel
vercel
```

O bien, desde la web de Vercel, importar el repositorio
[`carforck/Distancias-entre-objetos-paralelos-en-R-`](https://github.com/carforck/Distancias-entre-objetos-paralelos-en-R-) y desplegar con un clic — Vercel detecta automáticamente que es un sitio estático.

---

## 📱 Responsive

El visualizador se adapta a tres breakpoints principales:

- **≥ 1025 px** — Vista escritorio con panel lateral de 420 px y escena 3D al lado.
- **861 – 1024 px** — Panel reducido a 360 px.
- **521 – 860 px** — Layout en columna: panel arriba (tabs + entradas) y escena 3D debajo.
- **≤ 520 px** — Layout móvil compactado, controles flotantes reorganizados y ocultamiento del hint de teclado.

---

## 🧭 Cómo se usa

1. Al abrir, se muestra un **modal de bienvenida** con la información de la materia, el docente y los integrantes. Cerrarlo con el botón **Iniciar visualizador**, haciendo clic fuera, o con la tecla `Esc`.
2. Seleccionar una de las **cuatro pestañas** del panel lateral según el escenario que se quiera analizar.
3. Modificar los valores de los inputs — el cálculo y la visualización 3D se actualizan en **tiempo real**.
4. Usar los botones **Ejes / Cuadrícula / Etiquetas / Centrar** sobre la escena para personalizar la vista.
5. Arrastrar con el mouse para rotar, rueda para zoom, doble clic para recentrar la cámara.
6. El botón **ⓘ** del header reabre el modal con la información del proyecto en cualquier momento.

---

## 📁 Estructura

```
.
├── index.html      # UI, escena 3D (Three.js), modal y estilos
├── calculos.js     # Funciones puras de álgebra vectorial
├── vercel.json     # Configuración de despliegue estático
└── README.md
```

---

## 🧪 Fórmulas implementadas

| Escenario | Fórmula |
| --- | --- |
| Punto–Plano | `d = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²)` |
| Plano–Plano (paralelos) | `d = |D₁ − D₂| / √(A² + B² + C²)` |
| Recta–Recta (paralelas) | `d = |(P₂ − P₁) × v| / |v|` |
| Recta–Plano (`v · n = 0`) | `d(L, π) = d(P₀, π)` |

---

> Repositorio: <https://github.com/carforck/Distancias-entre-objetos-paralelos-en-R->
