# 🏟️ CANCHA — Plataforma de Retos Verificables y Proof of Work

> **"Cancha convierte lo que sabes hacer en credenciales que las empresas no pueden ignorar."**
> Proyecto desarrollado para la **Hackathon BCP 2026** (Patronato BCP, Perú).

---

## 🎯 ¿En qué consiste el proyecto?

**Cancha** es una plataforma de **Proof of Work (Prueba de Trabajo)** diseñada para el mercado laboral juvenil y de entrada en Latinoamérica. En lugar del CV tradicional auto-reportado (que perpetúa el círculo vicioso de *"te pido experiencia para darte experiencia"*), Cancha permite a los jóvenes resolver micro-desafíos de 60 a 120 minutos diseñados por empresas reales.

Al completar y aprobar un reto, el candidato obtiene una **Credencial Cancha**: una medalla digital premium inyectada con la identidad visual oficial de la empresa (inspirada en la legitimidad de AWS/GCP y en la psicología coleccionable de Counter-Strike 2). Esto genera un **portafolio visual de evidencia comprobable** que los reclutadores pueden filtrar y validar en segundos, reduciendo drásticamente las asimetrías de información y el costo de selección.

---

## ⚙️ Stack Tecnológico Actual (MVP Frontend)

La solución ha sido construida como una aplicación frontend interactiva de alta fidelidad, diseñada para ejecutarse sin latencias ni dependencias de backend durante la presentación ante el jurado:

1.  **Core React 19 + Vite 8:** Estructura modular reactiva de alto rendimiento con carga perezosa (*Lazy Loading*) de páginas para optimizar la velocidad y el Hot Module Replacement (HMR).
2.  **Tailwind CSS v4:** Motor de estilos de última generación para lograr una interfaz oscura ultra-premium. Incorpora:
    *   Variables HSL para la calibración cromática de rarezas metálicas (Bronce, Plata, Oro, Platino).
    *   Clases de utilidad personalizadas para desenfoques de vidrio (*glassmorphism*) y animaciones cinéticas de brillo metálico (*shimmer*).
    *   Soporte de **Perspectiva 3D** para la interactividad física de las tarjetas en hover.
3.  **Zustand 5 (State Management + Persistencia):** Manejo de estado ligero para controlar el progreso del candidato, sus entregas y sus credenciales ganadas. Utiliza el middleware `persist` para guardar el progreso automáticamente en el `localStorage` del navegador.
4.  **React Router DOM 7:** Enrutamiento declarativo para la navegación fluida entre la vista del candidato, del empleador, el feed de retos y la verificación de credenciales.
5.  **Motor Dinámico SVG (`badgeGenerator.js`):** Generador en caliente de credenciales vectoriales. Inyecta logotipos vectoriales originales de marcas líderes de LATAM (**BCP, Yape, Interbank, Rappi, Wally, Claro, Rimac y Tottus**) junto a filtros de relieve tridimensional y animaciones de brillo dinámico calculados según el score.
6.  **Motor Evaluador de IA Local (`aiSimulator.js`):** Un analizador semántico que procesa la respuesta real escrita por el postulante en el espacio de trabajo. Evalúa longitud de palabras, adjuntos de archivos y coincidencia de palabras clave por sector para generar un feedback dinámico estructurado de fortalezas y debilidades, simulando un llamado real a Claude/Gemini API en 15 segundos.
7.  **Modo Pitch Inversionista (`PitchControl.jsx`):** Un controlador interactivo flotante para guiar a los jueces a través del flujo de pitch de 3 minutos. Al activarse, despliega paneles en glassmorphism con KPIs de negocio (TAM de $1.2B, CAC de $0, incremento del costo de cambio +82%, K-factor de 1.4 y ROI del empleador) directamente sobre la interfaz de usuario.

---

## 🚀 Stack Tecnológico del Futuro (Roadmap de Escala)

Para la transición del MVP a un producto SaaS multinacional en mercados emergentes, se planifica incorporar las siguientes tecnologías:

### 1. Backend y Persistencia Distribuida
*   **Lenguajes/Frameworks:** Node.js (TypeScript) con NestJS o Go (Golang) por su alta concurrencia y velocidad para manejar millones de micro-desafíos simultáneos.
*   **Bases de Datos:** Arquitectura híbrida. **PostgreSQL** para la persistencia transaccional y relaciones B2B de empresas/candidatos, combinado con **MongoDB** o **Redis** para almacenar y cachear el feed dinámico de respuestas y logs temporales.

### 2. Infraestructura de Inteligencia Artificial (IA) Real
*   **APIs LLM Avanzadas:** Integración con **Google Gemini 2.0 Pro** y **Claude 3.5 Sonnet** mediante un backend proxy.
*   **Evaluación Multimodal:** Uso de agentes de IA para calificar las entregas no solo por texto, sino analizando capturas de pantalla, prototipos de Figma, código en repositorios y spreadsheets cargados.
*   **IA de Defensa (Anti-Cheat):** Modelos entrenados para detectar plagio directo de ChatGPT comparando la firma de escritura e incorporando un paso de **Defensa en Video** de 60 segundos, donde un agente de reconocimiento facial y análisis de habla valida que el candidato comprende la decisión de su entrega.

### 3. Sistema Criptográfico de Credenciales (W3C Standard)
*   **Verifiable Credentials (VC):** Emisión de credenciales basadas en firmas criptográficas de clave pública/privada (estándar W3C).
*   **Blockchain de Registro Inmutable:** Anclaje de hashes de verificación en redes distribuidas de bajo costo (como Polygon o Hyperledger) para asegurar que una empresa no pueda revocar arbitrariamente un logro de un joven y que sea falsificable en un 0%.

### 4. Integraciones B2B y Ecosistema ATS
*   **ATS Integrations:** APIs abiertas para conectar Cancha con sistemas de seguimiento de candidatos de grandes corporaciones (**Greenhouse, Lever, Workday**).
*   **Job Boards APIs:** Conexión con portales líderes de empleo en LATAM (**Bumeran, Computrabajo**) para inyectar automáticamente los "Badges de Cancha" directamente en las postulaciones de sus plataformas.

---

## 🛠️ Instalación y Uso del Proyecto

Clona el repositorio e instala las dependencias locales para levantar el servidor de desarrollo:

```bash
# Instalar dependencias
npm install

# Levantar servidor local en caliente (HMR)
npm run dev

# Generar empaquetado de producción
npm run build

# Previsualizar el bundle de producción localmente
npm run preview
```
