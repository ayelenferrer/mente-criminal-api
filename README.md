<h1 align="center">Mente Criminal · API</h1>

<p align="center">
  API REST del juego de investigación criminal Mente Criminal.
</p>

<p align="center">
  <a href="https://github.com/ayelenferrer/mente-criminal-frontend">Frontend</a> ·
  <a href="https://mente-criminal-frontend.vercel.app/">Jugar online</a>
</p>

## Funcionalidades

- **Usuarios:** registro con confirmación por correo, inicio de sesión y planes
- **Roles:** jugador y administrador
- **Casos:** creación, generación con inteligencia artificial, publicación y archivo
- **Investigaciones:** pistas, análisis de hipótesis y veredicto
- **Imágenes:** carga en la nube

## Rutas

Todas comienzan con `/v1`.

<details>
<summary><b>Autenticación</b></summary>

| Método | Ruta | Descripción | Acceso |
| --- | --- | --- | --- |
| POST | `/auth/register` | Registrar un usuario | Público |
| POST | `/auth/login` | Iniciar sesión | Público |
| GET | `/auth/confirmar/:token` | Confirmar la cuenta | Público |
| POST | `/auth/reenviar-confirmacion` | Reenviar el correo de confirmación | Público |

</details>

<details>
<summary><b>Usuarios</b></summary>

| Método | Ruta | Descripción | Acceso |
| --- | --- | --- | --- |
| PATCH | `/usuarios/:id/plan` | Cambiar de plan | Usuario |
| DELETE | `/usuarios/email/:email` | Eliminar un usuario | Admin |

</details>

<details>
<summary><b>Categorías</b></summary>

| Método | Ruta | Descripción | Acceso |
| --- | --- | --- | --- |
| GET | `/categorias` | Listar categorías | Usuario |
| GET | `/categorias/:id` | Obtener una categoría | Usuario |
| POST | `/categorias` | Crear una categoría | Admin |
| PATCH | `/categorias/:id` | Editar una categoría | Admin |
| DELETE | `/categorias/:id` | Eliminar una categoría | Admin |

</details>

<details>
<summary><b>Casos</b></summary>

| Método | Ruta | Descripción | Acceso |
| --- | --- | --- | --- |
| GET | `/casos` | Listar casos | Usuario |
| GET | `/casos/:id` | Obtener un caso | Usuario |
| POST | `/casos` | Crear un caso | Admin |
| POST | `/casos/generar` | Generar un caso con IA | Admin |
| PATCH | `/casos/:id` | Editar un caso | Admin |
| PATCH | `/casos/:id/publicar` | Publicar un caso | Admin |
| PATCH | `/casos/:id/archivar` | Archivar un caso | Admin |
| DELETE | `/casos/:id` | Eliminar un caso | Admin |

</details>

<details>
<summary><b>Investigaciones</b></summary>

| Método | Ruta | Descripción | Acceso |
| --- | --- | --- | --- |
| GET | `/investigaciones` | Listar investigaciones | Usuario |
| GET | `/investigaciones/:id` | Obtener una investigación | Usuario |
| POST | `/investigaciones` | Iniciar una investigación | Usuario |
| PATCH | `/investigaciones/:id` | Editar una investigación | Usuario |
| POST | `/investigaciones/:id/pistas` | Pedir una pista | Usuario |
| POST | `/investigaciones/:id/hipotesis` | Analizar una hipótesis | Usuario |
| POST | `/investigaciones/:id/veredicto` | Presentar el veredicto | Usuario |
| DELETE | `/investigaciones/:id` | Eliminar una investigación | Usuario |

</details>

<details>
<summary><b>Imágenes</b></summary>

| Método | Ruta | Descripción | Acceso |
| --- | --- | --- | --- |
| POST | `/uploads/cloudinary` | Subir una imagen | Admin |

</details>

## Tecnologías

<kbd>Node.js</kbd> <kbd>Express</kbd> <kbd>MongoDB</kbd> <kbd>Mongoose</kbd> <kbd>JWT</kbd> <kbd>Joi</kbd> <kbd>Groq</kbd> <kbd>Cloudinary</kbd> <kbd>Nodemailer</kbd> <kbd>Vercel</kbd>

## Ejecución local

1. Instalar las dependencias:
   ```bash
   npm install
   ```
2. Crear un archivo `.env` en la raíz con estas variables:
   ```env
   PORT=
   MONGO_URI=
   JWT_SECRET=
   SALTING_ROUNDS=
   GROQ_API_KEY=
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=
   EMAIL_HOST=
   EMAIL_PORT=
   EMAIL_USER=
   EMAIL_PASS=
   EMAIL_FROM=
   FRONTEND_URL=
   ```
3. Iniciar el servidor:
   ```bash
   npm run dev
   ```

## Sobre el proyecto

Proyecto académico de la materia Desarrollo Full Stack, Universidad ORT Uruguay.