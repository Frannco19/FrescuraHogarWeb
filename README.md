# Frescura Hogar Web

Frontend de Frescura Hogar, hecho con React, Vite y React Router. Usa la API de
[FrescuraHogarApp](https://github.com/Frannco19/FrescuraHogarApp).

## Qué se puede hacer

| | Administrador | Empleado |
| --- | --- | --- |
| Consultar productos, precios, historial, categorías y proveedores | Sí | Sí |
| Registrar entradas, salidas y ajustes de stock | Sí | Sí |
| Crear, editar y desactivar productos, categorías y proveedores | Sí | No |
| Cambiar costos y precios, y recalcular con el dólar del día | Sí | No |
| Importar listas de precios | Sí | No |
| Crear, desactivar y reactivar usuarios | Sí | No |

## Requisitos

- Node 22.22 o superior (`node -v`).
- El backend en `http://localhost:5261`, levantado con el perfil `http` desde la carpeta
  `FrescuraHogar` de su repositorio:

  ```
  dotnet run --project Web --launch-profile http
  ```

  En Visual Studio, elegí `http` en la lista que está al lado del botón de ejecutar. Con el
  perfil `https`, el backend redirige los pedidos a otro puerto y la app no puede usarlo.

## Probar en la PC

1. Copiá `.env.example` con el nombre `.env.local`.
2. Instalá y ejecutá:

   ```
   npm install
   npm run dev
   ```

3. Abrí `http://localhost:5173`.

## Probar en el celular

1. Conectá la PC y el celular a la misma Wi-Fi.
2. Ejecutá:

   ```
   npm run dev -- --host --mode celular
   ```

3. Abrí en el celular la dirección `Network` que muestra Vite, por ejemplo
   `http://192.168.0.10:5173`.
4. Para comprobar la conexión con el backend, abrí esa misma dirección con `/api/product`
   al final. Un error 401 (No autorizado) indica que funciona.

Si no abre, permití Node.js en el firewall de Windows para redes privadas.

El modo `celular` deja `VITE_API_BASE_URL` vacía: el celular le pide todo a Vite, y Vite lo
reenvía al backend. Así no hay que cambiar el CORS del backend ni escribir la IP de la PC.

## Stock

- **Stock** muestra los productos que llegaron a su mínimo. Desde ahí se registran las entradas.
- El botón «Stock» de cada producto permite registrar entradas, salidas y ajustes, y ver sus
  movimientos. Lo pueden usar administradores y empleados.
- En un ajuste se ingresa lo que se contó en el estante, no la diferencia, y el motivo.

## Sesión

- Se ingresa con un usuario del backend. El primer administrador sale de la configuración
  `InitialAdmin` del backend.
- Los demás usuarios se crean en **Usuarios**. El backend no permite editarlos ni cambiar su
  contraseña: si alguien la olvida, hay que desactivar ese usuario y crear otro con otro email.
- La sesión dura 1 hora, igual que el token. Se conserva al recargar la página y se pierde al
  cerrar la pestaña.

## Datos de ejemplo

La carpeta `ejemplos` trae datos inventados para recorrer la app sin cargar todo a mano: 5
categorías, 3 proveedores y 36 productos con costos, precios y stock.

1. Con el backend encendido, ejecutá `npm run ejemplos`.
2. Ingresá el email y la contraseña de un administrador. No se guardan.

Solo se conecta con `http://localhost:5261` y no modifica lo que ya cargaste. Los datos se
reconocen por el código `EJ-` de los productos y el texto «(ejemplo)» en categorías y
proveedores. Se pueden desactivar desde la app; el backend no borra registros.

Para probar la importación:

| Archivo | Proveedor | Qué muestra |
| --- | --- | --- |
| `lista-rio-claro.xlsx` | Distribuidora Río Claro | Aumentos, dos productos por vincular, códigos desconocidos y un costo sospechoso |
| `lista-horizonte-dolares.csv` | Importadora Horizonte | Costos en dólares |
| `lista-con-errores.xlsx` | Distribuidora Río Claro | Cinco errores, que impiden aplicar la lista |

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta la app en desarrollo |
| `npm run lint` | Busca errores comunes en el código |
| `npm run build` | Genera la versión de producción en `dist` |
| `npm run preview` | Muestra la versión generada |
| `npm run ejemplos` | Carga datos inventados en el backend local |

Para usar la versión de producción en la PC, con el paso 1 de «Probar en la PC» ya hecho,
detené `npm run dev`, ejecutá `npm run build` y `npm run preview`, y abrí `http://localhost:5173`.

## Si algo no funciona

| Qué pasa | Qué revisar |
| --- | --- |
| «No se pudo conectar con el servidor» | Que el backend esté encendido y que exista `.env.local`. Si lo acabás de crear, reiniciá `npm run dev` |
| «El backend está redirigiendo los pedidos a HTTPS» | Levantá el backend con el perfil `http` |
| `Port 5173 is already in use` | Cerrá la otra terminal que está ejecutando la app |
| El celular no abre la dirección `Network` | Que usen la misma Wi-Fi, y el firewall de Windows |
| La lista de ejemplo dice que no existe `EJ-017` | Ejecutá `npm run ejemplos` |

## Estructura

```
src/
├── components/   componentes compartidos
├── config/       variables de entorno, roles y monedas
├── context/      sesión del usuario y avisos
├── hooks/        hooks propios
├── layouts/      menú y marco de las páginas
├── pages/        una carpeta por módulo
├── router/       rutas de la app y control de acceso
├── services/     pedidos al backend y sesión guardada
├── styles/       colores, espacios y estilos globales
└── utils/        validaciones, números y formatos
```

Los archivos con JSX usan la extensión `.jsx`. El proyecto no usa TypeScript.
