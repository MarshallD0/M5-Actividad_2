# Tutorial paso a paso para estudiantes

## Objetivo de la practica

Vas a construir una app de React + TypeScript que consume una API publica.

La app debe hacer estas 4 cosas:

1. cargar publicaciones
2. buscar publicaciones por titulo
3. seleccionar una publicacion
4. cargar comentarios del post seleccionado

## Paso 1 - Crear el proyecto

Usa Vite con React y TypeScript.

```bash
npm create vite@latest practica-api -- --template react-ts
cd practica-api
npm install
npm run dev
```

## Paso 2 - Crear tipos y funciones de API

Analiza la estructura de `src/lib/api.ts`.

En este archivo se definen:

- `Post`
- `Comment`
- `fetchPosts()`
- `fetchCommentsByPost(postId)`

### Idea clave

TypeScript te ayuda a saber que forma tienen los datos antes de usarlos.

## Paso 3 - Uso del hook `usePosts`

Crea `src/hooks/usePosts.ts`.

El hook debe manejar:

- `posts`
- `loading`
- `error`

Y debe cargar datos cuando la app arranca.

### Que estas comprobando aqui

- `useEffect`
- `async/await`
- estado remoto

## Paso 4 - Crear la lista de publicaciones

Analiza el componente `PostList`.

Debe:

- recibir `posts`
- mostrar cada post con `map`
- permitir seleccionar uno

### Idea clave

No se pone toda la UI en `App.tsx`. Divide por responsabilidad.

## Paso 5 - Uso del hook `useComments`

Analiza el hook para comentarios.

Debe:

- recibir `postId`
- cargar comentarios solo cuando hay un post seleccionado
- manejar `loading` y `error`

## Paso 6 - Mostrar el detalle del post

Analiza el componente `PostDetail`.

Debe mostrar:

- titulo
- cuerpo
- comentarios

Si no hay post seleccionado, debe mostrar un estado vacio.

## Paso 7 - Agregar busqueda

Revisa `SearchBar` y el estado `searchTerm`.

Luego filtra los posts por titulo.

### Que estas practicando aqui

- input controlado
- estado derivado
- `useMemo`

## Paso 8 - Revisar la estructura final

Tu proyecto debe quedar con esta forma aproximada:

```text
src/
  components/
    PostDetail.tsx
    PostList.tsx
    SearchBar.tsx
  hooks/
    useComments.ts
    usePosts.ts
  lib/
    api.ts
  App.tsx
  main.tsx
```

## Preguntas de repaso

1. Por que `useEffect` es necesario para cargar posts?
2. Por que `useComments` depende de `postId`?
3. Cual es la diferencia entre estado y props en esta app?
4. Por que conviene tipar la respuesta de la API?

## Definicion de terminado

- [ ] veo una lista de posts
- [ ] puedo filtrar por titulo
- [ ] puedo seleccionar un post
- [ ] veo los comentarios del post seleccionado
- [ ] puedo explicar el flujo `fetch -> estado -> render`

## Ejercicio individual

1. Replica la estructura de ejemplo para consumir el API pública: https://thesimpsonsapi.com/
