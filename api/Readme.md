# Multer
Multer es una librería que permite cargar archivos (imágenes, documentos...) a través de multipart/form-data.


### Instalación
Este proyecto lo desarrollamos mediante TypeScript, por lo que es necesario instalar las siguientes dependencias que nos permiten ejecutar Node con TypeScript de manera local.

#### TypeScript
Esta librería nos permite generar el JavaScript resultante a partir de nuestros archivos fuente (.ts a .js).
```
npm i -D typescript
```

#### Ts-node
`ts-node` nos permite ejecutar archivos de TypeScript de manera local a través de Node. 
```
npm i -D ts-node
```

#### Express
Utilizamos el framework `express` para el desarrollo de nuestra api.
```
npm i express
```

#### Multer
Multer nos permitirá cargar archivos en el servidor a partir de una petición HTTP.
```
npm i multer
```

#### Types
Para permitir que nuestro editor reconozca los tipos de datos correspondientes a nuestra API desarrollada en Node y Express, será necesario instalar las declaraciones de los tipos de datos utilizados en el proyecto (node, express y multer).
```
npm i -D @types/node @types/express @types/multer
```
> Se deberán agregar los tipos necesarios de acuerdo a las dependencias que se utilizan en cada proyecto.

#### Nodemon
Una vez instalado `ts-node`, `nodemon` nos permite correr el api de manera local mientras escucha cambios a nuestros archivos .ts. 
```
npm i -D nodemon
```


## tsconfig.json
Para poder ejecutar TypeScript a través del comando `tsc`, es necesario generar el archivo `tsconfig.json` en raiz. 
Este archivo puede crearse manualmente o bien utilizando el comando `tsc --init`.

La estructura básica del archivo para nuestra API se muestra a continuación:
```
{
    "compilerOptions": {
        "target": "ES2022", # version de ES
        "outDir": "./dist", # carpeta en donde se generan los archivos .js
        "module": "NodeNext", # nodenext para versiones modernas de Node
        "esModuleInterop": true, # soluciona el problema de namespace. Por defecto es false
        "baseUrl": "src" # carpeta base de nuestro codigo fuente
    }
}
```

## Estructura de Carpetas
A continuación se muestra la estructura de carpetas utilizada en este proyecto. Cabe mencionar que no se está implementando MVC, por lo que se deberán considerar además las carpetas de controladores y modelos correspondientes.
```
├── dist
├── src
│   ├── middlewares
│   ├── routes
│   ├── index.ts
├── node_modules
├── package.json
├── tsconfig.json
└── .gitignore
```

## Desarrollo

1. Requerir `express` utilizando la nueva sintaxis
```
import express from 'express';
```

2. Crear una instancia de express
```
const app = express();
```

3. Definir el puerto
```
const port = process.env.PORT || 3000;
```

4. Iniciar la aplicación (listen):
```
app.listen(port, () => {
    console.log('app is running...');
});
```

5. Crear el archivo de rutas y requerir el router de express
```
import { Router } from 'express';
```

6. Definir un endpoint de prueba
```
const router = Router();

router.get('', (req, res) => {
    res.send('api works');
});

```

7. Exportar el router middleware
```
export default router;
```

8. Importar módulo de rutas en nuestro archivo principal (index.js)
```
import routes from './routes';
```

9. Utilizar el middleware de las rutas en la aplicación
```
app.use(routes);
```

10. Crear el archivo middleware y requerir multer
```
import multer, { diskStorage, FileFilterCallback } from 'multer';
```

11. Requerir `Request` de express.
```
import { Request } from 'express';
```

12. Definir el almacenamiento (nombre de archivo y carpeta) donde se realizará la carga del archivo
```
const storage = diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});
```

13. Requerir `path` y `fs` para crear la carpeta `uploads` en caso de que esta no exista.
```
import fs from 'fs';
import path from 'path';

const uploadFolder = path.join(__dirname, '..', '..', 'uploads');
if(!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder);
}
```

14. Crear una función para filtrar los archivos, ejemplo, a través de su extensión.
```
const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const validExtensions = ['jpg', 'jpeg', 'png']
    const extension = file.originalname.split('.').pop()?.toLowerCase();
    cb(null, validExtensions.includes(extension!));
}
```

15. Crear una instancia de multer y exportar el resultado.
```
export const upload = multer({
    storage,
    fileFilter
})
```

16. Importar el middleware en el archivo de rutas
```
import { upload } from './../middlewares/upload';
```

17. Crear el endpoint para carga de archivos implementando uno de los middlewares que ofrece multer (single, array, files)
```
router.post('/upload', upload.single('image'), (req, res) => {
    res.send('ok');
});

```

18. "Escuchar" las peticiones
```
app.listen(port, () => {
    console.log('app is running');
});
```

## Gitignore
Definimos el archivo `.gitignore` para ignorar las carpeta de `node_modules`, `dist` y `uploads`.
```
node_modules
dist
uploads
```

## Ejecutar
Para ejecutar el API de manera local, creamos el script `dev`, mismo que utilizará `nodemon` y ejecutara el archivo `index.ts` dentro de `src`.
```
"dev": "nodemon src/index.ts"
```

Para verificar el correcto funcionamiento del proyecto, abre tu navegador y visita [http://localhost:3000](http://localhost:3000)

Para el envío de archivos, puedes utilizar herramientas como [Postman](https://www.postman.com/downloads/), [Insomnia](https://insomnia.rest/) o [ResClient](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) de VSCode.
 