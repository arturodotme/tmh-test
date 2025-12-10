![TMH Logo](https://tmhus.com/assets/img/logo1.svg){ width=100 height=100 }

# TMH Práctica - Sistema de gestión de productos

##  Descripción

Sistema para la gestión y visualización de productos con panel administrativo y menú público, con las siguientes características:

- **Menú público**: Visualización de productos, filtrables por categorias
- **Dashboard administrativo**: Panel de control para gestionar productos
- **Autenticación**: Login necesario para poder acceder al dashboard administrativo
- **Métricas**: Visualizar valores como total de productos, productos por categoría y precio promedio de los productos

## Tecnologías utilizadas

### Frontend
- **Next.js** - Framework de React para aplicaciones web
- **React** - Biblioteca de JavaScript/TypeScript
- **Tailwind CSS** - Framework de CSS
- **shadcn/ui** - Componentes de UI

### Backend
- **Prisma Data Platform** - Servicio en la nube que provee la base de datos en PostgreSQL
- **Prisma** - ORM para manejo de base de datos
- **NextAuth** - Autenticación para Next.js
- **bcrypt** - Encriptación de contraseñas

### Runtime & Mas
- **Bun** - Runtime moderno de JavaScript
- **PG** - Cliente de PostgreSQL

## Instrucciones para correr localmente

### Prerrequisitos

- Bun instalado
- Base de datos PostgreSQL (local o en la nube)
- Git

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd tmh-test
```

### 2. Instalar dependencias
```bash
bun install
```

### 3. Configurar variables de entorno

Crear archivo `.env` en la root del proyecto:
```env
# Database
DATABASE_URL="STRING_DE_CONEXION_A_LA_BASE_DE_DATOS"

# NextAuth
NEXTAUTH_SECRET="SECRET_GENERADO_CON_OPENSSL"
NEXTAUTH_URL="http://localhost:3000"
```

Para generar `NEXTAUTH_SECRET` utilizar openssl, ya sea en la terminal de tu equipo u online:
```bash
openssl rand -base64 32
```

### 4. Configurar la base de datos
```bash
# Generar el cliente de Prisma
bunx prisma generate

# Crear las tablas en la base de datos
bunx prisma migrate dev --name init
```

### 5. Iniciar el servidor de desarrollo
```bash
bun dev
```
## Instrucciones sobre el despliegue (Railway)

### Paso 1: Crear cuenta en Railway

1. Ir a railway.app
2. Clic en **"Start a New Project"** o **"Login"**
3. Iniciar sesión con GitHub o email

### Paso 2: Crear nuevo proyecto

1. En el dashboard de Railway, clic en **"New Project"**
2. Seleccionar **"Deploy from GitHub repo"**
3. Buscar y seleccionar el repositorio (puede ser el original o un fork) del proyecto

### Paso 3: Agregar base de datos PostgreSQL (En caso de no contar con una)

1. En el proyecto de Railway, hacer clic en **"+ New"**
2. Seleccionar **"Database"**
3. Elegir **"Add PostgreSQL"**
4. Railway creará automáticamente una base de datos PostgreSQL
5. Esperar a que se inicialice

### Paso 4: Vincular la base de datos con la aplicación

1. Clic en el servicio de aplicación
2. Ir a **"Settings"** → **"Service"**
3. En la sección **"Variables"**, `DATABASE_URL` puede generarse automáticamente
4. Tambien se puede obtener la URL manualmente:
   - Hacer clic en el servicio **PostgreSQL**
   - Ve a **"Connect"**
   - Copia la **"Postgres Connection URL"**

### Paso 5: Configurar variables de entorno

1. Seleccionar el servicio de la aplicación
2. Ir a la pestaña **"Variables"**
3. Hacer clic en **"New Variable"** para cada una:

**DATABASE_URL**
```
postgresql://postgres:XXXXX@XXXXX.railway.app:5432/railway
```

**NEXTAUTH_SECRET**
```bash
# Genera uno ejecutando en tu terminal local:
openssl rand -base64 32
```
Ejemplo: `kX9mP2vL8qR5wN3jT6yU4eS7dF0gH1aZ2bC3xV4mN5o=`

**NEXTAUTH_URL**
```
https://ejemplo-app.up.railway.app
```
Reemplaza con el URL de Railway que se encuentra en settings


### Paso 6: Configurar dominio para NEXTAUTH_URL

1. En el servicio de la aplicación, ir a **"Settings"**
2. Bajar a la sección **"Domains"**
3. Copiar la URL y úsarla en la variable `NEXTAUTH_URL`

### Paso 7: Migraciones de Base de Datos

Railway no ejecuta automáticamente las migraciones de Prisma, así que se necesita hacerlo manualmente:

#### Usando Railway CLI

1. Instalar [Railway CLI](https://docs.railway.com/guides/cli)

2. Autenticación:
```bash
railway login
```

3. Vincular el proyecto:
```bash
railway link
```

4. Una vez seleccionado el proyecto, ejecutar las migraciones:
```bash
railway run bunx prisma migrate deploy
```


##  Credenciales de prueba
  - Email: `admin@tmh.com`
  - Password: `admin123`

##  Historias de usuario

### Administrador

#### Gestión de productos
> Como administrador  
> Quiero crear, editar y eliminar productos del menú  
> Para mantener la información actualizada

**Criterios de aceptación:**
- Poder crear nuevos productos con nombre, precio, descripción, categoría e imagen
- Poder editar cualquier campo de un producto existente
- Poder eliminar productos
- Ver cambios reflejados en el dashboard

#### Ver estado del menú
> Como administrador  
> Quiero ver un resumen de los productos (totales y por categoría)  
> Para entender rápidamente la composición del menú

**Criterios de aceptación:**
-  Conocer el número total de productos
-  Ver como están distribuidos los productos por categoría
-  Conocer el precio promedio de todos los productos

### Cliente

#### Ver menú digital
> Como cliente  
>Quiero ver un menú digital con nombre, precio e imagen de los productos  
> Para decidir que pedir

**Criterios de aceptación:**
- Ver todos los productos disponibles
- Cada producto muestra su información: imagen, nombre, descripción, categoría y precio
- Acceso público, no se necesita autenticación para visualizar el menú

#### 4. Navegar por categorías
> Como cliente  
> Quiero filtrar el menú por categorías  
> Para encontrar más fácil el tipo de producto que busco

**Criterios de aceptación:**
- Botones de filtrado por categoría
- Contador de productos por categoría
- Opción de "Todos" para ver el menú completo