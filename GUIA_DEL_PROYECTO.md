# Guía del proyecto React + Three.js

Este proyecto utiliza **Vite** para ejecutar y compilar, **React** para la interfaz y **Three.js** (mediante React Three Fiber) para mostrar modelos 3D.

## Ejecutar el proyecto

```bash
npm run dev
```

Vite mostrará una dirección local, normalmente `http://localhost:5173`. Para crear una versión de producción comprobable se usa:

```bash
npm run build
```

## Mapa general de carpetas

```text
.
├── public/                   Archivos que el navegador sirve sin procesar
│   └── models/               Modelos GLB usados por la escena
├── src/                      Código fuente de la aplicación
│   ├── assets/               Recursos que se importarán desde JavaScript/CSS
│   │   ├── models/
│   │   └── textures/
│   ├── components/           Componentes visuales reutilizables
│   │   ├── Car/
│   │   └── Scene/
│   ├── hooks/                Hooks propios de React (reservado)
│   ├── styles/               Estilos globales y de la aplicación
│   ├── utils/                Funciones auxiliares (reservado)
│   ├── App.jsx               Interfaz principal
│   └── main.jsx              Punto de entrada de React
├── index.html                Documento HTML que contiene #root
├── package.json              Dependencias y comandos npm
├── vite.config.js            Configuración de Vite y React
└── GUIA_DEL_PROYECTO.md      Este documento
```

Los archivos `.gitkeep` son marcadores: permiten conservar carpetas vacías en Git. Se pueden eliminar en cuanto la carpeta contenga archivos reales.

## Archivos de la raíz

### `package.json`

Define el nombre del proyecto, sus dependencias y los comandos disponibles.

- `npm run dev`: inicia el servidor de desarrollo con recarga automática.
- `npm run build`: genera los archivos optimizados en `dist/`.
- `npm run preview`: sirve localmente la última compilación de `dist/`.

Dependencias importantes:

- `react` y `react-dom`: construyen la interfaz.
- `three`: motor 3D.
- `@react-three/fiber`: permite escribir escenas Three.js usando componentes React.
- `@react-three/drei`: controles de cámara, cargadores de modelos y utilidades listas para usar.

No edites `package-lock.json` manualmente: npm lo actualiza al instalar o cambiar paquetes.

### `vite.config.js`

Activa el plugin oficial de React. Es necesario para que los archivos `.jsx` entiendan correctamente etiquetas como `<Canvas />` o `<main />`.

### `index.html`

Es la única página HTML base. Su elemento `<div id="root"></div>` es el lugar donde React dibuja toda la aplicación. Casi nunca hace falta editarlo; modifica `src/App.jsx` para cambiar lo que se ve.

### `.gitignore`

Evita subir a Git archivos generados o privados, como `node_modules`, `dist` y variables de entorno (`.env`).

## Código fuente: `src/`

### `src/main.jsx`

Es el inicio de JavaScript. Importa el componente `App`, los estilos globales y monta React dentro de `#root`.

Normalmente no hay que modificarlo. Solo cambia este archivo si, por ejemplo, necesitas añadir un proveedor global (tema, idioma, estado global o rutas).

### `src/App.jsx`

Es la composición principal de la página. Actualmente contiene el encabezado y el componente `<Scene />`.

Aquí puedes añadir paneles HTML normales alrededor del canvas: botones, un menú, instrucciones, fichas de información o controles. Por ejemplo:

```jsx
<button onClick={() => alert('Hola')}>Mi botón</button>
<Scene />
```

Los elementos HTML se escriben en `App.jsx`; los objetos 3D se escriben dentro de `Scene.jsx` o componentes que esta cargue.

### `src/styles/global.css`

Estilos generales de toda la página: fuente, color de fondo, márgenes y el modelo de tamaños `box-sizing`.

Úsalo para reglas que deberían aplicarse en toda la web. Por ejemplo, cambiar la fuente global o el color de fondo exterior.

### `src/styles/app.css`

Estilos específicos de la estructura HTML de `App.jsx`: el espaciado de `.app`, el encabezado y el título.

Modifica aquí el aspecto de la interfaz textual sin alterar el motor 3D.

## La escena 3D: `src/components/Scene/`

### `Scene.jsx`

Es el componente que crea el canvas y la escena Three.js. Sus piezas principales son:

- `<Canvas>`: crea el renderizador WebGL y la cámara. `camera` define la posición inicial y el campo de visión (`fov`).
- `dpr={[1, 2]}`: limita la resolución para que la escena se vea nítida sin consumir demasiados recursos.
- `<color attach="background" ... />`: define el color de fondo dentro del canvas.
- `<hemisphereLight>` y `<directionalLight>`: iluminan el modelo. Cambia sus colores, posición e intensidad para experimentar con el aspecto visual.
- `<Bounds fit clip observe>`: calcula el tamaño del modelo, lo centra y ajusta la cámara. Es útil porque evita tener que adivinar la escala de cada GLB nuevo.
- `<Suspense fallback={null}>`: espera a que termine la carga del modelo 3D. Más adelante puedes reemplazar `null` por un indicador de carga.
- `<CarModel />`: inserta el modelo 3D actual.
- `<gridHelper>`: dibuja la cuadrícula del suelo. Se puede quitar si no la necesitas.
- `<OrbitControls>`: permite girar, acercar y desplazar la cámara con el mouse.

Para cambiar el fondo, edita por ejemplo:

```jsx
<color attach="background" args={['#1b1b2f']} />
```

Para quitar la cuadrícula, elimina o comenta la línea `<gridHelper ... />`.

### `scene.css`

Da tamaño visible al canvas. La regla más importante es que `.scene` tiene una altura mínima; sin una altura, un canvas puede quedar invisible o negro.

Si quieres una escena a pantalla completa, prueba:

```css
.scene { height: 100vh; max-width: none; border-radius: 0; }
```

### `RotatingBox.jsx`

Es un ejemplo de objeto 3D animado. Ya no se muestra, porque fue sustituido por el modelo GLB, pero sirve para aprender la estructura básica:

- `useRef()` guarda una referencia a la malla.
- `useFrame()` se ejecuta en cada fotograma.
- `mesh`, `boxGeometry` y `meshStandardMaterial` crean el cubo, su forma y material.

Puedes volver a usarlo añadiendo `import RotatingBox from './RotatingBox.jsx'` en `Scene.jsx` y colocando `<RotatingBox />` dentro de `<Canvas>`.

## Modelo actual: `src/components/Car/CarModel.jsx`

Aunque la carpeta conserva el nombre `Car`, este archivo ahora representa a **Tsunomaki Watame**. El nombre podría cambiarse a `Character` en una futura limpieza, pero no afecta el funcionamiento.

El archivo fue generado con `gltfjsx` a partir del modelo GLB. Hace lo siguiente:

1. `useGLTF('/models/watame.glb')` descarga el archivo situado en `public/models`.
2. `SkeletonUtils.clone(scene)` crea una copia independiente del personaje y su esqueleto; es importante si alguna vez muestras más de una instancia.
3. `useGraph(clone)` obtiene los nodos y materiales por nombre.
4. Las etiquetas `<skinnedMesh>` dibujan las partes que dependen del esqueleto: ropa, pelo, cara y cuerpo.
5. `useGLTF.preload(...)` empieza a descargar el modelo antes de que se pinte, reduciendo la espera visible.

No conviene editar a mano los nombres `Object_261`, `Object_264`, etc.: proceden del GLB. Si sustituyes el modelo, vuelve a generar este archivo para que coincida con sus nodos.

La fuente del modelo y su licencia CC-BY 4.0 están indicadas en el encabezado del archivo generado. Si publicas el proyecto, conserva la atribución exigida por esa licencia.

## Recursos 3D: `public/models/`

- `watame.glb`: modelo que se carga actualmente.
- `lego-car.glb`: modelo anterior; no se usa actualmente. Puedes conservarlo como respaldo o eliminarlo cuando ya no lo necesites.

Los archivos dentro de `public` se consultan desde el navegador usando rutas que empiezan en `/`. Por eso el código carga:

```js
useGLTF('/models/watame.glb')
```

Si reemplazas el archivo con otro GLB y mantienes el mismo nombre (`watame.glb`), no necesitas cambiar la ruta. Si cambias el nombre, actualiza las dos rutas de `CarModel.jsx`: `useGLTF(...)` y `useGLTF.preload(...)`.

## Carpetas preparadas para crecer

### `src/assets/models/` y `src/assets/textures/`

Úsalas si quieres **importar** modelos o texturas desde el código, procesados por Vite. Para los GLB grandes del visor actual es más simple usar `public/models`.

### `src/hooks/`

Para lógica reutilizable de React. Ejemplos: `useKeyboardControls.js`, `useModelSelection.js` o `useExplodedView.js`.

### `src/utils/`

Para funciones sin interfaz. Ejemplos: convertir grados a radianes, limitar valores o construir posiciones de una animación.

## Cambiar el modelo por otro GLB

1. Copia el GLB a `public/models/`.
2. Genera de nuevo el componente desde la raíz del proyecto:

```bash
npx gltfjsx public/models/mi-modelo.glb --output src/components/Car/CarModel.jsx
```

3. En `CarModel.jsx`, ajusta las rutas generadas para que incluyan `/models/`:

```js
useGLTF('/models/mi-modelo.glb')
useGLTF.preload('/models/mi-modelo.glb')
```

4. Ejecuta `npm run dev` y comprueba la consola del navegador. `Bounds` debería adaptar la cámara automáticamente.

## Dónde añadir funcionalidades frecuentes

| Si quieres… | Lugar recomendado |
| --- | --- |
| Cambiar títulos, botones o paneles HTML | `src/App.jsx` y `src/styles/app.css` |
| Cambiar cámara, luces o fondo | `src/components/Scene/Scene.jsx` |
| Cambiar tamaño o borde del visor | `src/components/Scene/scene.css` |
| Sustituir o editar el modelo 3D | `public/models/` y `src/components/Car/CarModel.jsx` |
| Añadir una animación o interacción del personaje | Nuevo componente en `src/components/` o hook en `src/hooks/` |
| Agregar una librería | `npm install nombre-del-paquete` |

## Consejo antes de modificar

Haz cambios pequeños, guarda y mira el resultado en el navegador. Si aparece un error, la consola del navegador (F12 → Console) indica el archivo y línea responsable. Después de un cambio importante, ejecuta `npm run build`: si termina correctamente, el proyecto puede generar una versión de producción.
