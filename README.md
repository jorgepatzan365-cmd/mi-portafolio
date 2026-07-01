# Automatizaciones AI - Clínica Dental Inteligente 🦷💚

Landing Page Premium en **Dark Mode** con estética futurista "Dark Luxury" y acentos de color **Verde Neón**. Este sitio web fue diseñado para presentar los servicios odontológicos avanzados de Automatizaciones AI mediante el uso de inteligencia artificial, robótica e interacción 3D simulada con CSS y Canvas.

---

## 🎨 Sistema de Diseño

### 1. Paleta de Colores
- **Fondos:**
  - Negro Puro (`#000000`): Fondo principal inmersivo.
  - Gris Ultra Oscuro (`#050505`): Fondo secundario y divisor.
  - Gris Zinc Oscuro (`#0e0e11`): Fondo de tarjetas y elementos estructurados.
- **Acento Primario (Verde Neón):**
  - Base: `#22c55e` (RGB: `34, 197, 94`)
  - Brillante: `#4ade80` (Usado para glows y resaltados)
  - Oscuro: `#15803d` / `#166534` (Gradientes y estados activos)
- **Textos:**
  - Principal: `#FFFFFF` (Blanco puro para máxima legibilidad sobre fondo oscuro)
  - Secundario: `#E4E4E7` (Gris claro para descripciones y cuerpo)
  - Terciario/Desactivado: `#A1A1AA` / `#71717A` (Para etiquetas secundarias y metadatos)

### 2. Tipografía
- **Títulos/Display:** *Plus Jakarta Sans* (Google Fonts) – Para encabezados modernos y limpios con alto impacto visual.
- **Cuerpo de texto:** *Inter* (Google Fonts) – Para lectura cómoda y fluida.
- **Datos técnicos/Labels:** *JetBrains Mono* (Google Fonts) – Aporta una estética industrial y de alta tecnología.

---

## 📸 Recursos Generados (IA)

Todas las imágenes se encuentran guardadas y optimizadas en el directorio `/images/`:

1.  **`images/logo.png`**: Logotipo minimalista moderno con fondo transparente y acentos verde neón.
2.  **`images/hero_visual.png`**: Render 3D de una mandíbula holográfica con luces verde neón que sirve como visual principal de héroe.
3.  **`images/service_1.png`**: Visual de análisis e Inteligencia Artificial aplicada a escaneos 3D.
4.  **`images/service_2.png`**: Ortodoncia invisible premium exhibida bajo iluminación neón futurista.
5.  **`images/service_3.png`**: Dispositivo médico avanzado de limpieza dental ultrasónica y láser.
6.  **`images/service_4.png`**: Brazo micro-robótico para cirugías e implantes de alta precisión.
7.  **`images/service_5.png`**: Interfaz de diseño y modelado de sonrisa digital en 3D.
8.  **`images/service_6.png`**: Tecnología de blanqueamiento dental LED inteligente (termo-activado).

---

## ✨ Características y Efectos Implementados

-   **Efecto Sticky Navbar:** Transición fluida con desenfoque de fondo (`backdrop-filter`) al hacer scroll.
-   **Sistema de Partículas Dinámicas:** Creación dinámica con JS de 50 partículas flotantes en segundo plano que reaccionan con movimiento sutil.
-   **Visual Float 3D:** Animación fluida de levitación en el visual principal del héroe.
-   **Tarjetas Flip 3D Interactivas:** Tarjetas de servicios que giran 180° al pasar el mouse (hover) en desktop y mediante toques (tap/click) en dispositivos móviles.
-   **Contadores de Estadísticas Animados:** Incremento dinámico de los números de métricas cuando el usuario hace scroll y la sección se hace visible.
-   **Dashboard de Diagnóstico Clínico:** Gráfico dinámico en tiempo real dibujado mediante **HTML5 Canvas API** que emula frecuencias ultrasónicas dentales junto con una barra de porcentaje que sube gradualmente al escanear.
-   **Glow Effects:** Sombras proyectadas de color verde neón en botones, iconos y elementos clave que refuerzan la temática ciber-médica.
-   **Diseño 100% Responsivo:** Adaptado meticulosamente para Desktop XL, computadoras portátiles, tabletas de doble columna y smartphones.

---

## 🚀 Cómo Ejecutar de Forma Local

Al tratarse de una web estática compuesta por HTML, CSS y Javascript puro, puedes visualizarla directamente en tu navegador o utilizando un servidor web local sencillo.

### Opción 1: Servidor Local con Python (Recomendado)
Abre la consola de comandos en esta carpeta y ejecuta:
```bash
python -m http.server 8000
```
Luego abre tu navegador y entra a: [http://localhost:8000](http://localhost:8000)

### Opción 2: Abrir archivo directamente
Haz doble clic en el archivo `index.html` para abrirlo en cualquier navegador (como Chrome, Edge, Firefox o Safari).

---

## 🛠️ Personalización rápida

-   **Número de Teléfono y WhatsApp:** Puedes modificar el número de contacto principal (actualmente configurado como `+52 55 4169 8210`) editando los enlaces `tel:+525541698210` y `https://wa.me/525541698210` en el archivo `index.html` (dentro de la sección de contacto `#contacto` y del footer).
-   **Formulario de Contacto:** El formulario procesa los envíos a través de `script.js` con una simulación de respuesta rápida en 10 minutos. Puedes conectar esta lógica a servicios reales de correo u agendamiento como EmailJS, Formspree o un backend personalizado.
-   **Ajustar velocidad del gráfico Canvas:** Puedes modificar el valor de incremento de `scanLineX += 2.5` en `script.js` para acelerar o ralentizar la velocidad de escaneo.
-   **Cambiar servicios:** Solo debes alterar el contenido de las flip cards de servicios en el archivo `index.html`.
