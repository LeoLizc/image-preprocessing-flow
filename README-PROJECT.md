# Image Preprocessing Flow

Una aplicación web interactiva para crear flujos de procesamiento de imágenes usando React Flow. Esta aplicación permite crear visualmente pipelines de procesamiento de imágenes mediante un editor de nodos drag-and-drop.

## ✨ Características

- **Editor de Flujo Visual**: Usa React Flow para crear pipelines de procesamiento de imágenes de forma visual
- **Barra de Herramientas**: Búsqueda y inserción de nodos drag-and-drop
- **Sidebar Expansible**: Panel lateral para preview de imágenes procesadas (2-4 imágenes)
- **Nodos de Procesamiento**: Diversos tipos de nodos para filtros, ajustes y transformaciones
- **Interfaz Responsiva**: Diseño adaptable con transiciones suaves

## 🚀 Tipos de Nodos Disponibles

### Filtros
- **Blur**: Aplicar efecto de desenfoque
- **Sharpen**: Aumentar la nitidez de la imagen

### Ajustes
- **Brightness**: Ajustar el brillo
- **Contrast**: Modificar el contraste

### Transformaciones
- **Resize**: Cambiar el tamaño de la imagen
- **Crop**: Recortar la imagen
- **Rotate**: Rotar la imagen

### Salida
- **Output**: Nodo de salida final

## 🛠️ Tecnologías Utilizadas

- **React 19**: Framework principal
- **TypeScript**: Tipado estático
- **@xyflow/react**: Editor de flujo visual
- **Vite**: Herramienta de build
- **CSS**: Estilos personalizados

## 🎯 Cómo Usar

1. **Buscar Nodos**: Usa la barra de búsqueda superior para encontrar nodos
2. **Agregar Nodos**: Arrastra nodos desde el menú de búsqueda al canvas
3. **Conectar Nodos**: Haz clic y arrastra desde los conectores para crear el flujo
4. **Preview**: Usa el botón "Preview" para abrir/cerrar el panel lateral
5. **Visualizar**: Ve el preview de las imágenes procesadas en el sidebar

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Toolbar.tsx         # Barra de herramientas con búsqueda
│   ├── Toolbar.css        # Estilos de la barra de herramientas
│   ├── Sidebar.tsx        # Panel lateral de preview
│   └── Sidebar.css        # Estilos del panel lateral
├── App.tsx               # Componente principal con React Flow
├── App.css               # Estilos principales y React Flow
├── main.tsx              # Punto de entrada
└── index.css             # Estilos globales
```

## 🎨 Características del Diseño

- **Layout Responsive**: El viewport del flujo se ajusta cuando se abre/cierra el sidebar
- **Transiciones Suaves**: Animaciones fluidas para mejor UX
- **Tema Limpio**: Paleta de colores moderna y minimalista
- **Feedback Visual**: Estados hover y selección claramente diferenciados

## 🔧 Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 📝 Próximas Características

- [ ] Implementación real de procesamiento de imágenes
- [ ] Guardar/cargar flujos de trabajo
- [ ] Más tipos de nodos y filtros
- [ ] Exportar imágenes procesadas
- [ ] Historial de operaciones
- [ ] Configuración avanzada de nodos
