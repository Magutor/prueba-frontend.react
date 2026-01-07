# Rick & Morty Characters App

## Descripción
Esta es una aplicación en React que muestra personajes de la serie de animación **Rick & Morty**. Para ello, hemos usado la API pública [Rick and Morty API](https://rickandmortyapi.com/).  

Permite:  
- Mostrar un **listado de personajes** con su nombre, planeta y avatar.  
- **Seleccionar un personaje** para todos los sus detalles. 
- Filtrar personajes por **nombre, especie y ubicación**.  
- **Marcar personajes como favoritos** y verlos en una sección dedicada.  

La aplicación está diseñada siguiendo buenas prácticas de React, modularidad y principios de escalabilidad.

---

## Funcionalidades

### 1. Listado de personajes
- Cada personaje se muestra en una tarjeta (`CharacterCard`) con:
  - Nombre
  - Imagen / Avatar
  - Planeta
- Las tarjetas se muestran en un grid responsive (`CharacterList`).

### 2. Selección de personaje
- Al hacer clic en un personaje se abre el componente `CharacterDetail`.
- Se resaltan visualmente los personajes seleccionados.
- Muestra:
  - Nombre, estado, especie, tipo, género
  - Ubicación actual
  - Otros personajes que viven en ese planeta

### 3. Filtros
- Componente `SearchFilters` permite filtrar por:
  - Nombre
  - Especie
  - Ubicación
- El filtrado se realiza en tiempo real usando el estado centralizado en `App.js`.

### 4. Favoritos
- Cada tarjeta tiene un **botón para añadir o quitar favoritos**.
- Los favoritos se muestran en la sección `Favorites`.
- Evita conflicto con la selección del personaje usando `stopPropagation()`.

---

## Estructura del proyecto

src/
├─ components/
│ ├─ CharacterCard.jsx
│ ├─ CharacterList.jsx
│ ├─ CharacterDetail.jsx
│ ├─ SearchFilters.jsx
│ └─ Favorites.jsx
├─ App.js
├─ index.js


- **App.js**: estado principal, fetch de la API, manejo de selección, filtros y favoritos.
- **components/**: componentes reutilizables, modulares y responsables de su funcionalidad.
- **styles/**: estilos incluido dentro de los jsx. 

---

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/Magutor/prueba-frontend.react.git
