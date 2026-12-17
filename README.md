# Web de Inverso Technologies

Landing estática con [Astro](https://astro.build). Se publica en https://inversotech.pe con GitHub Pages.

## Uso
    nvm use        # Node 24
    npm install
    npm run dev    # http://localhost:4321
    npm run build  # genera dist/

Los textos, servicios y teléfono están en `src/data/site.ts`.

## Publicar (una sola vez)
1. Crear el repositorio en GitHub (público en el plan gratuito) y subir la rama `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Settings → Pages → Custom domain: `inversotech.pe`.
4. En el proveedor del dominio, crear estos registros DNS:

| Tipo  | Nombre | Valor |
|-------|--------|-------|
| A     | @      | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| AAAA  | @      | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| CNAME | www    | USUARIO.github.io |

5. Cuando GitHub emita el certificado, activar **Enforce HTTPS**.

`www.inversotech.pe` redirige solo a `inversotech.pe`.
