# Rendering Patterns in React

Este proyecto documenta la implementación y el análisis de diversos patrones de diseño en React, enfocados en la optimización de la arquitectura de componentes, la gestión de estados y la escalabilidad del código.

## Objetivos del Proyecto

El propósito de este laboratorio es aplicar patrones avanzados para resolver problemas comunes en el desarrollo de interfaces de usuario, tales como el acoplamiento excesivo, la duplicidad de lógica y la dificultad en el mantenimiento de estados compartidos.

## Patrones Implementados

### 1. Componentes Controlados y Props de Control
Se analiza la delegación del estado hacia componentes superiores. Este patrón permite que el componente padre mantenga el control total sobre el comportamiento del hijo, garantizando la consistencia de los datos en toda la aplicación.

### 2. Compound Components (Componentes Compuestos)
Implementación de una arquitectura donde varios componentes colaboran entre sí compartiendo un estado implícito. Este patrón es utilizado para crear interfaces complejas, como sistemas de pestañas (Tabs), permitiendo una sintaxis declarativa y flexible sin saturar al desarrollador con múltiples propiedades manuales.

### 3. Container and Presenter Pattern
Aplicación de la separación de responsabilidades mediante la división de componentes en dos categorías:
- **Containers:** Encargados de la lógica de negocio, peticiones a APIs y gestión de efectos secundarios.
- **Presenters:** Componentes puros dedicados exclusivamente a la representación visual de los datos recibidos mediante propiedades.

### 4. Custom Hooks
Extracción de lógica de estado y ciclos de vida a funciones externas reutilizables. Este enfoque permite desacoplar la lógica de la interfaz, facilitando las pruebas unitarias y la reutilización de funcionalidades en diferentes módulos del sistema.

## Aspectos Técnicos

- **TypeScript:** Uso de interfaces y tipos para asegurar la integridad de los datos y el correcto flujo de propiedades entre componentes.
- **Manejo de Asincronía:** Implementación de flujos de carga, manejo de errores y limpieza de efectos en peticiones de red.
- **Modularidad:** Organización de archivos basada en la función técnica de cada módulo para facilitar la navegación y el crecimiento del proyecto.

## Ejecución del Proyecto

Para visualizar las implementaciones de este repositorio, siga estos pasos:

1. Instale las dependencias necesarias:
   ```bash
   npm install
   ```

2. Inicie el entorno de desarrollo:

    ```bash
    npm run dev
    ```

3. El proyecto estará disponible en el puerto local indicado por la consola