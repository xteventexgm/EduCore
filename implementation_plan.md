# 🎓 Planificación Exhaustiva: Sistema de Gestión de Matrículas y Calificaciones

Este documento presenta el análisis detallado, diseño arquitectónico, modelos de datos y propuestas visuales para el desarrollo del **Sistema de Gestión de Matrículas**. Se priorizará un diseño ultra-premium, moderno y dinámico (Dark Mode, Glassmorphism, Micro-animaciones) con almacenamiento puramente local.

---

## 1. Análisis de Requisitos

> [!NOTE]
> Todos los datos de la aplicación se gestionarán en memoria y persistirán utilizando **LocalStorage** del navegador, eliminando la necesidad de un backend o base de datos externa para esta fase.

### 1.1. Requisitos Funcionales
* **Req01: Administrar Matrículas**. El sistema debe permitir visualizar un listado tabular de todos los estudiantes matriculados en diferentes cursos.
* **Req02: Gestión Completa (CRUD)**.
  * **Insertar**: Registrar una nueva matrícula seleccionando a un estudiante de una lista y a un curso (Materia).
  * **Modificar**: Actualizar los datos de una matrícula (ej. calificaciones).
  * **Eliminar**: Remover una matrícula existente.
  * **Restricción**: Un estudiante *no puede* matricularse en el mismo curso más de una vez.
* **Req03: Reporte Estadístico General**. Generar un reporte tabular que muestre el total de estudiantes aprobados y reprobados con su respectivo porcentaje sobre el total de matrículas.
* **Req04: Reporte Estadístico por Materia**. Generar un reporte tabular que muestre, por cada materia, el número de aprobados, reprobados, y sus respectivos porcentajes.
* **Req05: Dashboard y Navegación**. Implementar un menú de opciones principal para acceder a los módulos de la aplicación, haciendo uso de librerías modernas de componentes visuales (Angular Material o PrimeNG).

---

## 2. Modelado de Datos y Reglas de Negocio

El sistema se fundamentará en el siguiente modelo de objetos.

### 2.1. Diagrama de Clases (UML)

```mermaid
classDiagram
    class Persona {
        +String cedula
        +String nombres
        +String apellidos
        +String sexo
        +Date fechaNacimiento
    }
    
    class Estudiante {
        +String idEstudiante
    }
    
    class Materia {
        +String codigo
        +String nombre
        +Number creditos
    }
    
    class Matricula {
        +String idMatricula
        +Estudiante estudiante
        +Materia materia
        +Number parcial1
        +Number parcial2
        +Number examenRecuperacion
        +Number calificacionFinal()
        +Number notaDefinitiva()
        +String estadoAprobatorio()
    }

    Persona <|-- Estudiante : Hereda
    Matricula "1" o-- "1" Estudiante : Tiene
    Matricula "1" o-- "1" Materia : Tiene
```

### 2.2. Reglas de Negocio Computadas

El estado de aprobación se calcula automáticamente con los siguientes criterios:

1. **Calificación Final (CF)** = Promedio de Parcial 1 (P1) y Parcial 2 (P2).
   * Si `CF >= 7` ➔ **"Aprobado"**
   * Si `CF < 5.5` ➔ **"Reprobado"**
2. **Examen de Recuperación (ER)**: 
   * Si `5.5 <= CF < 7`, el estudiante rinde examen de recuperación.
3. **Nota Definitiva (ND)** = `(CF * 0.4) + (ER * 0.6)`.
   * Si `ND >= 7` ➔ **"Aprobado"**
   * Si `ND < 7` ➔ **"Reprobado"**

---

## 3. Propuesta de Diseño y Experiencia de Usuario (UI/UX)

Para garantizar un diseño *premium* y cautivador que cumpla con los lineamientos visuales modernos, se ha generado el siguiente concepto visual (Mockups).

> [!TIP]
> **Paleta de Colores**: Interfaz en *Dark Mode* con acentos vibrantes (neón, azul cyan y púrpura) para los componentes clave, empleando *glassmorphism* (efectos translúcidos) para las tarjetas y tablas.

````carousel
![Dashboard Principal y Navegación](C:\Users\Dell\.gemini\antigravity-ide\brain\b51b4f35-2928-4848-a707-f6e7b814d8b2\dashboard_mockup_1782591282976.png)
<!-- slide -->
![Módulo de Administración de Matrículas (Tabla de Datos)](C:\Users\Dell\.gemini\antigravity-ide\brain\b51b4f35-2928-4848-a707-f6e7b814d8b2\matriculas_mockup_1782591292937.png)
<!-- slide -->
![Módulo de Reportes y Estadísticas](C:\Users\Dell\.gemini\antigravity-ide\brain\b51b4f35-2928-4848-a707-f6e7b814d8b2\reports_mockup_1782591302646.png)
````

---

## 4. Estructura de Interfaz (Tablas de Diseño)

A continuación, se detalla la composición de las vistas principales basadas en los requerimientos.

### 4.1. Vista: Administración de Matrículas (Req01 y Req02)

| Columna | Origen de Dato | Formato Visual / Diseño |
| :--- | :--- | :--- |
| **Estudiante** | `Estudiante.apellidos` + `nombres` | Texto Resaltado / Avatar con Iniciales |
| **Materia** | `Materia.nombre` | Badge (Etiqueta) de Color con borde redondeado |
| **P1 / P2** | Entrada numérica | Texto (Editable en el modal) |
| **CF** | Calculado aut. | Texto en escala de grises suave |
| **ER** | Entrada numérica (si aplica) | Campo de texto sólo si (5.5 <= CF < 7) |
| **Nota Def.** | Calculado aut. | Texto Destacado en Negrita |
| **Estado** | Reglas de Negocio | **Badge Verde** (Aprobado) / **Badge Rojo** (Reprobado) |
| **Acciones** | UI Buttons | Iconos modernos (Edit, Delete) al hacer hover |

> [!IMPORTANT]
> **Diseño de Interacción (Modales)**: Se diseñará un cuadro de diálogo (Modal) para **Insertar** o **Modificar** la matrícula. Para facilitar el uso, el selector de Estudiantes y de Materias serán menús desplegables (Dropdowns/Autocompletes) con búsqueda interna.

### 4.2. Vistas: Reportes Estadísticos (Req03 y Req04)

**Reporte General**
| Estado | Cantidad | Porcentaje (%) | Representación Visual (Barra de progreso) |
| :--- | :---: | :---: | :--- |
| **Aprobado** | X | Y% | ████████████░░ (Barra Verde Brillante) |
| **Reprobado** | Z | W% | ████░░░░░░░░░░ (Barra Roja Intensa) |
| **Total** | N | 100% | |

**Reporte por Materias**
| Materia | Aprobados | Reprobados | % Aprobación | % Reprobación |
| :--- | :---: | :---: | :---: | :---: |
| *Nombre Materia* | X | Y | A% | B% |

---

## 5. Arquitectura Técnica (Angular)

El proyecto se estructurará siguiendo buenas prácticas modulares en Angular:

```mermaid
graph TD
    A[App Module] --> B[Core Module]
    A --> C[Shared Module]
    A --> D[Features Module]
    
    B -.-> B1(Servicios: Almacenamiento Local, Notificaciones)
    C -.-> C1(UI Componentes: Material UI / PrimeNG)
    
    D --> E[Dashboard Feature]
    D --> F[Matriculas Feature]
    D --> G[Reportes Feature]
    
    F --> F1(Vista Listado Tabla)
    F --> F2(Modal Insertar/Editar)
    
    G --> G1(Vista Reporte General)
    G --> G2(Vista Reporte por Materias)
```

### 5.1. Esquema de Persistencia Local (LocalStorage)

Los datos se guardarán como estructuras JSON. Las claves en el `LocalStorage` serán:
- `db_estudiantes`: Arreglo de objetos `Estudiante`.
- `db_materias`: Arreglo de objetos `Materia`.
- `db_matriculas`: Arreglo de objetos `Matricula` (asocia estudiante, materia y calificaciones).

---

## 6. Plan de Acción / Hitos de Implementación

1. **Configuración del Proyecto Base**: Inicializar Angular, instalar librería de UI e implementar estilos base para *Dark Mode*.
2. **Capa de Lógica y Datos (Servicios)**: Crear la conexión con `localStorage` y cargar un "Mock Data" (Datos de prueba de estudiantes y materias) para poder matricular al iniciar el proyecto.
3. **Desarrollo del Dashboard (Layout)**: Implementar Sidebar, navegación (Routing) y barra superior.
4. **Módulo de Matrículas (El Core)**: Crear la tabla dinámica, la lógica de negocio matemática, validaciones anti-repetición y los Modales (Formularios) de creación/edición.
5. **Módulo de Reportes**: Agrupar los datos computados y representarlos en tablas/visuales estadísticos.
6. **Pulido Final**: Efectos hover, notificaciones de éxito (toasts), y aseguramiento del look & feel *Premium*.

## 💬 Preguntas Abiertas antes de Implementar

1. ¿Deseas usar **Angular Material** o **PrimeNG** como tu librería principal de componentes (ambas cumplen con el requerimiento)?
2. ¿Te parece bien si en el primer paso programo que el sistema inyecte automáticamente unos 5 "Estudiantes" y "Materias" de prueba en el *LocalStorage* para que puedas probar todo de inmediato, sin tener que crear un módulo para agregarlos manualmente?
