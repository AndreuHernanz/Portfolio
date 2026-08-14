# Media

Todo el contenido estático (imágenes, GIFs, vídeos) del portfolio vive aquí.
Al estar dentro de `public/`, Next.js lo sirve tal cual: la ruta en el navegador es
la ruta del archivo sin el prefijo `public`.

```
public/media/projects/goovide/images/cover.webp
        ↓
/media/projects/goovide/images/cover.webp
```

## Estructura

```
public/media/
├── projects/            un directorio por proyecto (slug en kebab-case)
│   └── <slug>/
│       ├── images/      capturas, cover, GIFs
│       └── video/       clips (mp4/webm) y su poster
├── shared/
│   ├── images/          fotos y gráficos que no son de un proyecto (avatar, hero, fondos)
│   ├── icons/           logos de tecnologías, iconos sueltos
│   └── video/           vídeo de fondo / showreel general
└── cv/                  PDFs descargables del CV
```

Los slugs actuales coinciden con los proyectos de `lib/data.ts`:
`mr-shake-shop`, `goovide`, `into-the-groove`. Al añadir un proyecto nuevo,
crea su carpeta con el mismo slug.

## Convenciones de nombres

Todo en minúsculas y kebab-case, sin espacios ni acentos.

| Archivo | Uso |
| --- | --- |
| `cover.webp` | imagen principal de la card del proyecto (16:9) |
| `01-<que-es>.webp`, `02-…` | galería, numerada para mantener el orden |
| `demo.gif` | preview corto en bucle |
| `demo.mp4` / `demo.webm` | mismo clip en vídeo (mejor que GIF si pesa mucho) |
| `demo-poster.webp` | primer frame del vídeo, para el atributo `poster` |

## Formatos y peso

- **Imágenes:** WebP (o AVIF). Máx. ~1600 px de ancho, apunta a < 300 KB.
- **GIFs:** solo para clips muy cortos. A partir de ~2 MB, conviértelo a `.mp4`
  silencioso con `loop` + `autoplay` + `muted` + `playsInline`; pesa mucho menos.
- **Vídeos:** H.264 en `.mp4` (compatibilidad) y opcionalmente `.webm` (tamaño).
  Siempre con su `-poster.webp`. Por encima de ~10 MB, mejor alojarlo fuera del
  repo (YouTube/Vimeo/CDN) y enlazarlo — Git no lleva bien los binarios grandes.

## Uso en componentes

```tsx
import Image from "next/image";

<Image
  src="/media/projects/goovide/images/cover.webp"
  alt="Goovide — pantalla principal"
  width={1600}
  height={900}
/>
```

Las rutas se referencian desde `lib/data.ts` (igual que el resto del contenido),
no directamente en los componentes.
