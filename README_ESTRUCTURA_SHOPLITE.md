# ShopLite - Estructura inicial del proyecto

Este repositorio queda organizado en tres partes:

```txt
WEB3/
├── ProyectoWEB3/       Backend ASP.NET Core Web API
├── web-shoplite/       Cliente web React + Vite
└── android-shoplite/   Cliente Android React Native + Expo
```

## Responsables

- Backend: Ricardo.
- Web PC: Camila.
- Android: Santiago.

## Orden recomendado para trabajar

1. Ricardo ejecuta el backend y confirma el puerto.
2. Camila configura la URL de la API en `web-shoplite/.env`.
3. Santiago configura la URL de la API en `android-shoplite/src/services/api.js`.
4. Cada integrante trabaja en su rama de Git.

## Ramas sugeridas

```bash
git checkout -b develop
git checkout -b ricardo-backend
git checkout -b camila-web
git checkout -b santiago-mobile
```

Nadie debe trabajar directamente sobre `main`.

