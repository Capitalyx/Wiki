---
title: Interfaz
description: HUD, editor del HUD, seguimiento de misión, menú X, inventario, maletero, chat y notificaciones
---

Las teclas indicadas son las de por defecto. Se cambian en **Ajustes → Asignación de teclas → FiveM** (teclas `X`, `TAB` y `B`).

## El HUD

| Elemento | Contenido |
|----------|-----------|
| **Dinero y trabajo** | Tu dinero y tu trabajo actual (arriba a la derecha) |
| **Misión en curso** | Lo que hay que hacer ahora (ver más abajo) |
| **Tutorial** | El paso del tutorial en curso |
| **Rush de trabajo** | El trabajo que paga más en este momento |
| **Objetivo común** | El progreso del objetivo del servidor y tu parte |
| **Gasolinera** | Los clientes y la cisterna cuando tu gasolinera está de servicio |
| **Horno de la panadería** | La cocción de la hornada, cerca del horno de tu panadería |
| **Velocímetro del vehículo** | Velocidad, combustible y daños |
| **Panel del tren** | Información del tren o del tranvía de servicio |
| **Barra de XP** | La XP ganada y las subidas de nivel |

### Editar el HUD: `/hud_edit`

El comando `/hud_edit` abre el editor:

- arrastra cada elemento con el ratón para colocarlo;
- haz clic en un elemento para ajustar su **Tamaño** o pulsar **Ocultar**; la rueda del ratón sobre un elemento también cambia su tamaño;
- flechas del teclado para ajustar con precisión (Mayús = ×10);
- **Adaptar a la resolución** agranda o reduce todo el HUD según tu pantalla (referencia 1920×1080);
- **Restablecer** (un elemento) o **Restablecer todo**;
- **Guardar** para conservar la disposición, **Cancelar** o `Esc` para salir sin cambios.

El **Chat** y el **Minimapa** también se ajustan en el editor (posición, tamaño, ocultar). Un chat oculto se sigue abriendo con `T`. El mapa grande y las notificaciones no se pueden mover.

La disposición se guarda en tu PC.

## Seguimiento de misión

Durante un trabajo, el panel **Misión en curso** muestra el objetivo actual, un detalle y una barra de progreso (paradas, paquetes, litros…). Se actualiza solo en cada paso. `/stopJob` termina el servicio y vacía el panel.

En la **Zona de Descanso**, si está libre, el mismo panel muestra tus puntos de fidelidad, el tiempo contado hoy y cuándo está lista tu bonificación de descanso (ver [Dinero](/es/guides/money/#zona-de-descanso-y-tienda-de-fidelidad)).

## El menú X

Tecla `X`:

| Pestaña | Contenido |
|---------|-----------|
| **Jugadores en línea** | Quién juega ahora, con su trabajo y su nivel total |
| **Perfil** | Ejes Jugador, Conducción, Fuerza, árbol global, bonificaciones activas, estadísticas |
| **Desafíos** | Desafíos del día y de la semana |
| **Logros** | Niveles permanentes y sus recompensas |
| **Clasificaciones** | Ganancias semanales, fortuna, nivel total, por trabajo |
| **Inmuebles** | Tus propiedades, su alquiler y su caja |

Ver [Progresión](/es/guides/progression/) y [Dinero](/es/guides/money/) para el detalle de cada pestaña.

Otros menús: `/skills` (niveles de todos tus trabajos), el **Centro de Empleo** (elegir un trabajo, abrir su árbol de habilidades), el garaje y el concesionario (ver [Vehículos](/es/guides/vehicles/)).

## Inventario

Tecla `TAB`: **Mi inventario**.

- **Bolsillos**: 40 casillas y **50 kg** de base. El eje **Fuerza** añade 2 kg cada 10 niveles, el árbol global hasta 15 kg.
- Haz clic en un objeto para ver sus detalles y acciones (**Usar**, **Dar**, **Dejar en el suelo**).

| Atajo | Acción |
|-------|--------|
| Arrastrar | Mover |
| Mayús + clic | Transferir todo |
| Ctrl + clic | Dividir una pila |
| Doble clic | Usar / coger |
| Clic derecho | Acciones |
| `Esc` | Cerrar |

**En el suelo**: un objeto dejado aparece como una bolsa. Los objetos dejados en el mismo sitio se agrupan. Para recogerlos, abre el inventario justo al lado: aparecen en la columna **Suelo**. Un depósito que nadie toca desaparece a los 15 minutos.

**Dar**: a un jugador cercano. Algunos objetos no se pueden dar (los minerales y lingotes del minero, por ejemplo).

**Maletero**: tecla `B` cerca de tu vehículo. Solo se pueden abrir tus vehículos y tu vehículo de trabajo en misión (ver [Vehículos](/es/guides/vehicles/#maletero)).

**Proveedor**: algunos lugares (muelle del repartidor, almacén de la gasolinera, proveedor de la panadería) abren una columna **Proveedor**: arrastra un artículo a tus bolsillos para cogerlo o comprarlo.

## Chat

Tecla `T`. Pestañas:

- **General**: todo el servidor;
- **Trabajos**: solo los jugadores que tienen el mismo trabajo que tú (también con `/job <mensaje>`);
- **Servidor**: anuncios del servidor (subidas de nivel, eventos), solo lectura.

Mensajes privados: `/mp <ID único> <mensaje>` abre una pestaña **MP** con ese jugador. `/mpclose` cierra la conversación privada abierta.

Tu rol de Discord (staff, beta tester…) aparece en color delante de tu nombre.

<Aside type="tip">

En el chat, `Tab` completa los comandos y `↑` `↓` eligen en la lista de sugerencias.

</Aside>

## Notificaciones

Los mensajes del juego (paga, errores, recompensas, mantenimiento…) se muestran como notificaciones en pantalla durante unos segundos. Los mensajes importantes (subida de nivel, rush, objetivo común) también tienen su propio elemento en el HUD.

## Comandos de la interfaz

| Comando | Efecto |
|---------|--------|
| `/hud_edit` | Editar la disposición del HUD |
| `/skills` | Niveles de todos tus trabajos |
| `/tuto` | Reabrir la introducción del tutorial, o volver a poner el GPS del paso en curso |
| `/setLang <fr\|en\|es\|de>` | Cambiar el idioma |
| `/wiki` | Abrir esta wiki |
| `/discord` | Abrir el Discord |
