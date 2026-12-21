# Imágenes de Cafe Andino

Guarda tus imágenes acá respetando estas rutas. El frontend las toma automáticamente;
mientras un archivo no exista, la interfaz muestra un marcador con su ruta.

## Estructura

```
public/assets/
├── auth/
│   └── cafe-panel.jpg          → panel izquierdo de login y registro (vertical, ~1200×1600)
├── dashboard/
│   └── hero-banner.jpg         → banner de bienvenida del dashboard (horizontal, ~1200×800)
├── common/
│   └── avatar-edward.jpg       → foto de perfil del usuario (cuadrada, ~400×400)
├── products/
│   ├── espresso-andino.jpg
│   ├── cortado-panela.jpg
│   ├── capuchino-clasico.jpg
│   ├── latte-vainilla.jpg
│   ├── mocaccino-cacao.jpg
│   ├── cold-brew-naranja.jpg
│   ├── affogato.jpg
│   ├── limonada-cafe.jpg
│   ├── torta-zanahoria.jpg
│   ├── croissant-mantequilla.jpg
│   ├── alfajor.jpg
│   ├── taza-andina.jpg
│   ├── granos-origen-250.jpg
│   └── prensa-francesa.jpg
└── gallery/
    ├── barra-espresso.jpg
    ├── grano-tostado.jpg
    ├── latte-art.jpg
    ├── interior-cafe.jpg
    ├── reposteria.jpg
    ├── equipo-baristas.jpg
    ├── finca-origen.jpg
    ├── terraza.jpg
    └── detalle-taza.jpg
```

## Dónde se centralizan las rutas

- `src/data/images.ts` → slots de autenticación, dashboard, perfil y galería.
- `src/data/products.ts` → campo `image` de cada producto del catálogo.

Formatos recomendados: `.jpg` o `.webp` optimizados (idealmente < 300 KB por imagen).
