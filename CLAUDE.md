# CLAUDE.md — booster-landing

Landing page de Booster Chile con una plataforma de demostración bajo `/app`: sitio estático (SPA) servido con nginx. Decide Felipe Vicencio.

## Comandos

```bash
npm ci                 # instalar dependencias (hay package-lock.json); también en cada worktree nuevo
npm run lint           # eslint .
                       # typecheck: no hay script aparte; `tsc -b` corre dentro de `npm run build`
                       # tests: no hay (ni script ni archivos de test)
npm run build          # tsc -b && vite build
npm run dev            # servidor de desarrollo de Vite
npm run preview        # sirve el build local
```

No hay CI de GitHub: el repo no tiene `.github/workflows/`. Existe `cloudbuild.yaml` (construye la imagen, la publica y despliega a Cloud Run); qué evento lo dispara no se ve en el repo: por confirmar. Antes de dar algo por terminado, lint y build terminan sin errores y su salida va en el PR.

## Trampas y decisiones

- El `README.md` es el de la plantilla de Vite sin modificar: no describe el proyecto. El `name` de `package.json` tampoco coincide con el nombre del repo.
- El mapa (`src/components/ShipmentMap.tsx`) lee `VITE_GOOGLE_MAPS_API_KEY`; sin ella muestra un aviso en lugar del mapa. No hay `.env.example`. Las variables `VITE_*` se incrustan en el build: el `Dockerfile` y `cloudbuild.yaml` no pasan esa variable, así que cómo llega al build desplegado está por confirmar. Los archivos `*.local` están ignorados por git.
- Node: el `Dockerfile` construye con `node:22-alpine`; no hay `.nvmrc` ni `engines` en `package.json`.
- nginx escucha en el puerto 8080 y redirige toda ruta a `index.html` (SPA); cachea los estáticos por un año (`nginx.conf`).
- Despliegue: `cloudbuild.yaml` despliega a Cloud Run con acceso público sin autenticación, usando la etiqueta de imagen por defecto (sin versión). Proyecto y región están en ese archivo. Quién lo ejecuta y cuándo: por confirmar.
- `.agent/skills/` contiene skills de diseño para agentes (sistema de diseño «Bold & Human» y una base de datos de UI/UX). Están versionados archivos `__pycache__/*.pyc` dentro de esa carpeta.

## Fuente de verdad

No hay specs ni decisiones de arquitectura en el repo. La referencia de diseño visual es `.agent/skills/Booster/SKILL.md`. Dónde viven las decisiones de producto: por confirmar.

## Alcance y autonomía en este repo

- Sin preguntar: leer, editar, ramas (prefijos: por confirmar), commits, push de la rama de trabajo, PR en borrador, verificaciones.
- Requiere aprobación de Felipe Vicencio: fusionar a `main`, despliegues (ejecutar Cloud Build o `gcloud run deploy`), cambios a `cloudbuild.yaml`, `Dockerfile` o `nginx.conf`, secretos y proveedores externos (clave de Google Maps).
- Nunca: push a `main`, force-push, `--admin`, saltar checks o hooks.

## Qué se impone solo (y qué no)

- CI: no hay checks en GitHub. Si Cloud Build corre automáticamente: por confirmar.
- Protección de la rama principal: por confirmar.
- Permisos del repo (`.claude/settings.json`): no existe el archivo; nada se bloquea por esa vía.
- Hooks locales: ninguno versionado.
- Solo texto (depende del agente): alcance, verificar antes de usar, nivel de terminado y cierre.

## Reglas comunes

Copia de las reglas generales (`~/.claude/CLAUDE.md` en los Mac de Felipe), porque las sesiones en la nube solo leen este archivo. Lo específico de este repo, arriba, manda sobre esta sección.

- Al empezar: `git fetch` y una rama creada desde la rama principal actualizada. Repite el pedido en una línea: qué harás y qué no, y con qué motivo si harás algo distinto.
- Alcance: haz exactamente lo pedido; lo no pedido se propone en una línea al cierre. Una sesión, un frente, una rama. Una decisión de producto abierta se pregunta una vez, con tu opción recomendada, antes de escribir código.
- Verificar antes de usar: toda función, ruta, columna, variable de entorno, flag o recurso se abre en su fuente antes de usarlo; lo que no abriste no lo escribas. «No lo encontré» no es «no existe»: busca por tres vías y di dónde. Ningún recurso se da por existente en otro entorno. Comentarios y documentación describen lo que el código hace hoy. Las cifras salen de un comando que muestras; lo estimado se dice.
- Antes de codificar: un cambio no trivial lleva plan con criterios de aceptación comprobables; la lógica crítica, test primero con rojo mostrado y referencia independiente de la implementación. Si el plan no sirve, detente y dilo.
- Autonomía: sin preguntar, leer, editar, ramas, commits, push de tu rama, PR en borrador y poner la rama al día con un merge de la principal. Pregunta una vez, con tu opción recomendada, por contratos públicos, migraciones que tocan datos, dependencias nuevas y deuda deliberada. Nunca, salvo que este archivo lo autorice: push a la rama principal, force-push, `--admin`, `--no-verify` u otra forma de saltar checks, fusionar, desplegar a producción, aplicar infraestructura o escribir en bases de producción, leer o escribir secretos. Lo que `.claude/settings.json` bloquea no se intenta por otra vía (`git -C`, `sh -c`, la API de GitHub).
- Bloqueo: unos 4 intentos con enfoques distintos; después detente y escala con qué probaste y qué falló. No cierres un turno con una pregunta si puedes seguir con lo que no depende de la respuesta.
- Trabajo en paralelo: una sesión por worktree (`claude -w <nombre>`); en un checkout nuevo corre primero el comando de instalación.
- Terminado: declara el nivel con evidencia (código: los comandos de verificación de arriba corridos en el momento; main: fusionado con los checks en verde; staging, si existe; prod: criterio comprobado con un dato real). Antes de declarar código, pide una revisión independiente (`/code-review` o un subagente que no escribió el cambio), contrastada con la spec si existe. Sin placeholders, `TODO` ni `catch` que traguen errores; un test que no puede fallar no es evidencia.
- Comunicación: en español; evidencia antes que narrativa; lo inferido se marca como inferido; una violación de estas reglas se declara.
- Cierre: cada entrega termina con este bloque y nada después:

      ## Cierre
      - Pedido: <una línea>
      - Hecho: <qué quedó, con PR o commit>
      - Nivel: código | main | staging | prod verificado
      - Evidencia: <comando y resultado, o enlace>
      - Sin verificar: <lista, o «nada»>
      - Te toca: <una decisión con mi opción recomendada, o «nada»>
