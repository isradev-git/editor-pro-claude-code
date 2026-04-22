# TASKS — Serie de Videos "Semana Gratis El Dios en la Placa"
## 20 – 24 de Abril de 2026

---

## CONTEXTO GLOBAL

**Libro:** El Dios en la Placa — Israel Zamora Tejero  
**Género:** Ciencia ficción biopunk / body horror  
**Plataformas:** TikTok + Instagram Reels  
**Formato:** Vertical 1080x1920 · 30fps · Remotion  
**Tool:** Remotion (React + TypeScript)  
**Recursos:** `public/recursos-edep/` (imágenes + Conthrax.ttf)  
**Font display:** Conthrax  
**Font body/mono:** Space Mono  

**Design system:**
```
--bg:        #000000
--primary:   #cc7722   (color principal libro)
--secondary: #ff3a18   (rojo orgánico)
--text:      #e8e8d0   (blanco hueso)
--text-dim:  #6b6b5a   (gris orgánico)
```

**Componentes reutilizables ya construidos:**
- `GlitchText.tsx`
- `BioParticles.tsx`
- `ScanLines.tsx`
- `OrganicWipe.tsx`
- `ChromaticText.tsx`
- `PulseIcon.tsx`

**CTA de reseña (texto estándar para el final de cada video):**
> *"Si lo lees, una reseña en Amazon es lo que más ayuda a que otros lo encuentren."*

---

## REGLAS GLOBALES DE PRODUCCIÓN

- [ ] Todos los videos terminan con el logo / nombre del libro
- [ ] Todos los videos (excepto el día 22) incluyen el CTA de reseña sutil al final
- [ ] Duración objetivo: 30–55 segundos por video
- [ ] Misma paleta de color en todos los videos (coherencia de serie)
- [ ] Música/sonido: dark ambient, biopunk, ~-18dB (si se añade)
- [ ] Render: `--codec h264 --audio-codec aac --quality 90`

---

## VIDEO 0 — Pre-lanzamiento
**Fecha de publicación:** 18 de abril de 2026  
**Estado:** ✅ COMPLETADO Y SUBIDO  
**Concepto:** Anuncio Kindle Unlimited + Semana Gratis 20-25 de abril  
**Archivo:** `VideoVertical.tsx` / `VideoHorizontal.tsx`

---

## VIDEO 1 — Día 20
**Fecha de publicación:** 20 de abril de 2026  
**Estado:** ✅ COMPLETADO  
**Título interno:** "Empieza hoy"  
**Duración objetivo:** 30–40 segundos  
**Objetivo:** Conversión inmediata — que la gente vaya a Amazon y lo descargue ahora

### Concepto
Es el día de arranque. La semana gratis acaba de empezar. El video tiene que ser directo y con urgencia real. No es el momento de explicar la trama. Es el momento de decir **"está aquí, está gratis, ve a buscarlo ahora"**.

### Guion / Estructura
| Bloque | Duración | Contenido |
|--------|----------|-----------|
| Intro | 0–3s | Imagen atmosférica + partículas. Sin texto. |
| Hook | 3–10s | *"Hoy empieza la Semana Gratis de El Dios en la Placa"* |
| Contexto | 10–20s | *"Del 20 al 24 de abril, el ebook está gratis en Amazon. Sin condiciones."* |
| Por qué | 20–30s | *"Si tienes dudas sobre si este libro es para ti, esta es tu oportunidad. Lee. Decide. Sin riesgo."* |
| CTA | 30–38s | *"Búscalo en Amazon. El Dios en la Placa."* + título en pantalla |
| CTA reseña | 38–40s | *"Si lo lees, una reseña nos ayuda enormemente."* (pequeño, sutil) |

### Notas visuales
- Arranque con la portada del libro, Ken Burns lento
- Texto principal: Conthrax, grande, color ámbar #cc7722
- Las fechas "20–24" en rojo con glow
- Final: título del libro centrado, fade a negro

### Assets necesarios
- [x] `portada.png` — usado
- [x] `PROLOGO.png`, `LOTE909.png` — usados en bloques intermedios

### Archivos creados
- [x] `src/compositions/Video_Dia20.tsx` — 1350f / 45s / 8 bloques
- [x] Registrado en `src/Root.tsx` como `VideoDia20`
- [x] Script `npm run render:dia20` añadido a `package.json`

---

## VIDEO 2 — Día 21
**Fecha de publicación:** 21 de abril de 2026  
**Estado:** ✅ COMPLETADO  
**Título interno:** "La Ciencia Real"  
**Duración objetivo:** 40–50 segundos  
**Objetivo:** Credibilidad + curiosidad — mostrar que el libro tiene base científica real

### Concepto
El gancho más diferenciador del libro es que la ciencia que lo sustenta es **real y ya está ocurriendo**. El experimento DishBrain (neuronas humanas que aprendieron a jugar al Pong en 5 minutos) es el punto de partida. Este video explica eso y termina conectándolo con la novela. No es marketing de género. Es divulgación científica que vende.

### Guion / Estructura
| Bloque | Duración | Contenido |
|--------|----------|-----------|
| Hook | 0–8s | *"En 2022, científicos cultivaron neuronas humanas en una placa de Petri. Les pusieron el Pong. En 5 minutos, aprendieron a jugar."* |
| Escalada | 8–20s | *"Sin programación. Sin instrucciones. Solo tejido vivo adaptándose."* |
| Pregunta | 20–28s | *"¿Qué pasa cuando lo que cultivas en un laboratorio decide que no quiere morir?"* |
| Conexión | 28–38s | *"Esa pregunta es El Dios en la Placa. Una novela donde la ciencia no es el escenario. Es el personaje."* |
| CTA | 38–46s | *"Gratis en Amazon hasta el 24 de abril."* |
| CTA reseña | 46–50s | Texto sutil de reseña |

### Notas visuales
- Estética de microscopio / lab / datos
- Texto técnico en Space Mono (como terminal)
- La pregunta central en Conthrax grande con glitch
- Visualización abstracta de red neuronal (BioParticles más denso)

### Assets necesarios
- [ ] Imagen de organoides / microscopía
- [ ] Imagen de red neuronal abstracta (opcional)

### Archivos a crear
- [ ] `src/compositions/Video_Dia21.tsx`
- [ ] Registrar en `src/Root.tsx`

---

## VIDEO 3 — Día 22
**Fecha de publicación:** 22 de abril de 2026  
**Estado:** ⬜ PENDIENTE  
**Título interno:** "Necesito tu reseña"  
**Duración objetivo:** 35–45 segundos  
**Objetivo:** Conseguir reseñas verificadas en Amazon — explicando el mecanismo real

### Concepto
Video más honesto y directo de la serie. Sin dramatismo. Sin mendigar. Explicar **exactamente cómo funciona el algoritmo de Amazon** y por qué una reseña esta semana tiene el máximo peso posible. El tono es de alguien que te explica cómo funciona un sistema, no de alguien pidiendo un favor.

### Guion / Estructura
| Bloque | Duración | Contenido |
|--------|----------|-----------|
| Hook | 0–6s | *"Amazon tiene un algoritmo. Y para que recomiende un libro, necesita señales."* |
| Mecanismo | 6–18s | *"La señal más potente es una reseña verificada. Sin ellas, el libro existe, pero Amazon no lo muestra a nadie. Con 15 reseñas empieza a aparecer en recomendados."* |
| La oportunidad | 18–28s | *"Si descargaste El Dios en la Placa esta semana, tu descarga cuenta como compra verificada. Tu reseña tiene el máximo peso posible en el algoritmo."* |
| La petición | 28–36s | *"No necesita ser larga. Solo real. Un párrafo. Una frase. Lo que sentiste. Tarda 2 minutos."* |
| CTA | 36–43s | *"Es lo más útil que puedes hacer para que este libro llegue a más gente."* |

### Notas visuales
- Estética más sobria, menos efectos
- Texto tipo terminal / datos (Space Mono protagonista)
- Números: "15 reseñas", "2 minutos" — en verde grande
- Sin aberración cromática excesiva — credibilidad sobre espectáculo
- Final: pantalla con instrucción simple "Amazon → El Dios en la Placa → Escribir reseña"

### Assets necesarios
- [ ] Imagen de fondo oscura (portada u otra)

### Archivos a crear
- [ ] `src/compositions/Video_Dia22.tsx`
- [ ] Registrar en `src/Root.tsx`

---

## VIDEO 4 — Día 23
**Fecha de publicación:** 23 de abril de 2026  
**Estado:** ⬜ PENDIENTE  
**Título interno:** "Las Botas Amarillas"  
**Duración objetivo:** 40–50 segundos  
**Objetivo:** Conexión emocional — mostrar la historia humana detrás del horror

### Concepto
Sin spoilers. El video más emocional de la serie. No habla de ciencia, no habla de fechas. Habla de un hombre. Kaelo, técnico de mantenimiento nivel 3, que solo quería cobrar su cheque. Las botas amarillas son el símbolo: lo último humano que le quedó. El tono es de trailer de drama, no de ciencia ficción. Esto engancha a un público diferente.

### Guion / Estructura
| Bloque | Duración | Contenido |
|--------|----------|-----------|
| Intro | 0–6s | *"Kaelo era técnico de mantenimiento. Nivel 3. Sector 9."* |
| Humanización | 6–16s | *"No era un héroe. No tenía un plan. Solo quería cobrar su cheque y sobrevivir otro turno."* |
| El giro | 16–26s | *"Entonces encontró algo que no debería haber encontrado. Y lo se llevó a casa."* |
| El símbolo | 26–36s | *"Lo último humano que le quedó fueron sus botas amarillas."* (pausa) |
| Gancho | 36–44s | *"El Dios en la Placa no es una historia de héroes. Es una historia de lo que perdemos cuando algo nos necesita más de lo que nosotros nos necesitamos a nosotros mismos."* |
| CTA | 44–48s | *"Gratis en Amazon hasta el 24 de abril."* |
| CTA reseña | 48–50s | Texto sutil de reseña |

### Notas visuales
- El video más lento y quieto de la serie
- Paleta: menos verde, más ámbar / ocre / negro
- Texto aparece palabra por palabra, sin glitch — más peso
- Las botas amarillas como elemento visual si hay imagen
- Música más melancólica si se usa

### Assets necesarios
- [ ] Imagen oscura, humana, no de ciencia
- [ ] Imagen de botas / trabajo / Sector 9 (si existe en recursos)

### Archivos a crear
- [ ] `src/compositions/Video_Dia23.tsx`
- [ ] Registrar en `src/Root.tsx`

---

## VIDEO 5 — Día 24
**Fecha de publicación:** 24 de abril de 2026  
**Estado:** ⬜ PENDIENTE  
**Título interno:** "Último día"  
**Duración objetivo:** 25–35 segundos  
**Objetivo:** Urgencia máxima — último empujón de conversión + llamada fuerte a reseñas

### Concepto
El más corto y directo de todos. Sin introducción. Urgencia desde el primer frame. Dos mensajes en paralelo: **"última oportunidad de descargarlo gratis"** y **"si ya lo leíste, deja tu reseña ahora"**. El CTA de reseña en este video es fuerte, no sutil — es el cierre de la semana.

### Guion / Estructura
| Bloque | Duración | Contenido |
|--------|----------|-----------|
| Hook inmediato | 0–5s | *"Hoy es el último día."* — texto solo, grande, rojo |
| CTA descarga | 5–15s | *"El ebook de El Dios en la Placa lleva gratis 4 días. A las 23:59 de hoy vuelve a su precio normal."* |
| CTA reseña | 15–27s | *"Y si ya lo leíste — Amazon necesita tu reseña para recomendarlo. Sin reseñas, no aparece. Con las tuyas, llega a más lectores. Tarda 2 minutos."* |
| Cierre | 27–33s | Título del libro. *"Gracias."* Fade a negro. |

### Notas visuales
- Abre directo en negro con texto rojo — sin intro atmosférica
- Contador o reloj visual si es viable
- Urgencia en la tipografía: Conthrax bold, grande, sin respiración
- El "Gracias" final en blanco hueso, pequeño — contraste emocional
- Más rápido en los cortes que los anteriores

### Assets necesarios
- [ ] `portada.jpg` (cierre)

### Archivos a crear
- [ ] `src/compositions/Video_Dia24.tsx`
- [ ] Registrar en `src/Root.tsx`

---

## CHECKLIST GLOBAL DE PRODUCCIÓN

### Antes de empezar cada video
- [x] Assets de imagen disponibles en `public/assets/edep/`
- [x] `Conthrax-SemiBold.otf` verificada en `public/assets/edep/`
- [x] Componentes reutilizables funcionando

### Por cada video
- [ ] Composición creada en `src/compositions/`
- [ ] Registrada en `src/Root.tsx`
- [ ] Preview validado en `npm start`
- [ ] Timing revisado frame a frame
- [ ] Render vertical completado → `out/`
- [ ] Render horizontal completado → `out/` (si aplica)
- [ ] Archivo nombrado correctamente: `edep-dia20.mp4`, `edep-dia21.mp4`, etc.

### Antes de publicar cada día
- [ ] Revisar caption de la publicación (copy para TikTok/Reels)
- [ ] Hashtags preparados
- [ ] Link de Amazon en bio actualizado

---

## ORDEN DE CONSTRUCCIÓN

```
Video 1 (Día 20)  →  Video 2 (Día 21)  →  Video 3 (Día 22)
→  Video 4 (Día 23)  →  Video 5 (Día 24)
```

Construir y renderizar con mínimo **24h de antelación** antes de la fecha de publicación.

---

*Proyecto: El Dios en la Placa — Israel Zamora Tejero*  
*Serie: Semana Gratis · 20–24 Abril 2026*