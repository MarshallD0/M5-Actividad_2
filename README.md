# Practica desde cero: React + TypeScript consumiendo una API publica

Esta practica esta pensada para una clase de 2 horas.

## Objetivo
Construir una app llamada **Explorador de publicaciones** que:

- consuma una API publica con `fetch`
- use `async/await`
- cargue publicaciones con `useEffect`
- filtre resultados con un input controlado
- cargue comentarios del post seleccionado

API usada:
- `https://jsonplaceholder.typicode.com`

## Conceptos de React que se practican

- `useState`
- `useEffect`
- formularios controlados
- renderizado de listas
- render condicional
- componentizacion
- hooks personalizados
- TypeScript para tipar datos remotos

## Estructura del proyecto

- `src/lib/api.ts`: funciones para consumir la API
- `src/hooks/usePosts.ts`: carga y filtra posts
- `src/hooks/useComments.ts`: carga comentarios del post seleccionado
- `src/components/`: UI separada por responsabilidad

## Como ejecutar

```bash
cd /Users/admon/Desktop/chat/practica_api_publica
npm install
npm run dev
```

## Archivos de apoyo para clase

- [GUIA-CLASE.md](/Users/admon/Desktop/chat/practica_api_publica/GUIA-CLASE.md)
- [GUIA-ESTUDIANTE.md](/Users/admon/Desktop/chat/practica_api_publica/GUIA-ESTUDIANTE.md)
