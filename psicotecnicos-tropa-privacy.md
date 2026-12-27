# Política de Privacidad — Psicotécnicos Tropa

**Última actualización:** 27/12/2026

Esta Política de Privacidad describe cómo se gestionan los datos cuando utilizas la aplicación móvil **Psicotécnicos Tropa** (en adelante, la “App”).

## 1. Responsable

**Responsable/Desarrollador:** Andymarcial (autor de la App)  
**Contacto:** psicotecnicostropa@gmail.com

## 2. Datos que se recogen

La App está diseñada para funcionar sin necesidad de cuenta. Aun así, para que algunas funciones técnicas funcionen correctamente, pueden tratarse los siguientes datos:

### 2.1 Identificador anónimo de la instalación (ID interno)
- **Qué es:** un identificador aleatorio generado por la App para reconocer la instalación. No procede de identificadores de hardware, publicidad u otros datos personales.
- **Para qué se usa:**
  - Identificar al usuario de forma anónima en el sistema de suscripciones (RevenueCat).
  - Mantener coherencia del estado de la suscripción/restauración de compras.
- **Dónde se guarda y trata:** se almacena localmente en el dispositivo (SharedPreferences) y se transmite cifrado a RevenueCat como `appUserID`.

### 2.2 Datos de uso y progreso (almacenamiento local)
- **Qué se guarda:** progreso de entrenamiento (bloque/posición) y resultados de simulacros.
- **Para qué se usa:** permitir que el usuario continúe donde lo dejó y ver su evolución.
- **Dónde se guarda:** en el propio dispositivo (SharedPreferences). El intento gratuito tiene un sistema de recuperación separado, descrito en el apartado 2.4.

### 2.3 Compras y suscripciones
La App utiliza **Google Play Billing** (Android) y el SDK de **RevenueCat** para gestionar compras y suscripciones.

- RevenueCat puede tratar información relacionada con la compra/suscripción (p. ej. estado de la suscripción, identificadores de producto, eventos de compra) para prestar el servicio.
- Las compras se procesan por **Google Play**. La App no recibe ni almacena datos de pago sensibles (p. ej. número de tarjeta).

### 2.4 Simulacro gratuito en Android

Para recuperar el intento gratuito tras reinstalar, se envían a Cloudflare el identificador de Android limitado a la app y al perfil, junto con un token de Play Integrity. El servicio conserva un valor derivado del identificador, el estado del intento y su progreso. Google verifica la instalación. El servidor de la app no guarda el identificador original en claro.

### 2.5 Tropa IA

La guía consulta en el móvil los resultados, el baremo, el número de fallos y, tras responder, el ejercicio corregido. El panel conserva hasta 20 intercambios en memoria. Puedes borrarlos en Opciones. No incluyas información sensible.

Al abrir Tropa IA, la app comprueba por defecto si puede usar Gemini Nano a través de Google ML Kit. Si no está listo, usa Qwen3 si ya está instalado y hay suficiente memoria libre. En los demás casos usa la guía local. En Opciones puedes elegir «Usar solo la guía». Esta preferencia se guarda en el móvil y evita las comprobaciones automáticas en las siguientes aperturas. La comprobación no envía tus mensajes ni inicia descargas de modelos. Si faltan componentes de Gemini Nano, la app te pedirá permiso antes de solicitar su descarga a Android AICore. Android gestiona esos componentes y puede continuar la descarga aunque cierres el panel. Como alternativa, algunos móviles permiten descargar Qwen3 desde Hugging Face. La descarga solo comienza si la aceptas. El modelo ocupa unos 344 MB, se guarda en el almacenamiento privado de la app y puede eliminarse desde Opciones. Las preguntas, las respuestas y el resumen de progreso usados para generar texto se procesan en el dispositivo.

Si pulsas «Reportar respuesta» y eliges un motivo, la app envía al equipo a través de Cloudflare el motivo, el tipo de consulta y el modelo. El servicio conserva durante 30 días una marca diaria por combinación de categorías. El aviso no incluye textos del chat, identificadores del móvil ni resultados.

## 3. Servicios de terceros

La App usa los siguientes servicios/SDKs de terceros:

### 3.1 RevenueCat
- **Finalidad:** gestión de suscripciones, estado premium, restauración de compras.
- **Datos tratados:** identificador anónimo (appUserID), información de suscripción/compra, diagnósticos técnicos.
- **Más información:** https://www.revenuecat.com/privacy/

### 3.2 Google Play / Google Play Billing
- **Finalidad:** procesamiento de compras y suscripciones.
- **Más información:** https://policies.google.com/privacy

### 3.3 Servicios técnicos y modelos locales

- [Google ML Kit](https://developers.google.com/ml-kit/android-data-disclosure) puede transmitir información técnica de la aplicación y del dispositivo, identificadores de instalación, métricas de rendimiento y tamaños de entrada y salida con fines de diagnóstico y análisis de uso.
- [Hugging Face](https://huggingface.co/privacy) y su red de distribución reciben la solicitud de descarga de [Qwen3](https://huggingface.co/litert-community/Qwen3-0.6B), incluida la dirección IP.
- [Cloudflare](https://www.cloudflare.com/privacypolicy/) procesa solicitudes del simulacro gratuito, avisos de respuestas y señales agregadas de uso. Para medir el uso se transmiten eventos y categorías de procedencia, sin el texto del chat.
- Los avisos de convocatoria se descargan desde GitHub. Abrir una fuente externa conecta con el sitio correspondiente. Los proveedores de red pueden tratar la dirección IP y otros datos técnicos para atender las solicitudes.

## 4. Publicidad y analítica

- **Publicidad:** la App **no muestra anuncios**.
- **Analítica/Tracking:** la App no integra actualmente un SDK de analítica tipo Firebase Analytics. RevenueCat puede recopilar métricas técnicas de suscripciones necesarias para su funcionamiento.

## 5. Permisos

La App puede solicitar/usar los siguientes permisos:

- **Internet (`android.permission.INTERNET`)**: necesario para comunicarse con Google Play/RevenueCat durante la gestión de compras/suscripciones, acceder a los servicios del apartado 3 y abrir enlaces (por ejemplo, soporte o enlaces a Google Play).
- **Billing (`com.android.vending.BILLING`)**: necesario para compras dentro de la app.

## 6. Base legal

Dependiendo del tipo de datos:
- **Ejecución del servicio (contrato):** para permitir el uso de la App y, si aplica, la verificación/gestión de la suscripción.
- **Interés legítimo:** para mantener el funcionamiento técnico y la seguridad.
- **Cumplimiento legal:** cuando sea necesario por obligaciones relacionadas con compras/suscripciones.

## 7. Conservación

- Los datos de progreso se conservan **en el dispositivo** mientras el usuario no desinstale la App o no borre los datos.
- La información de suscripción se conserva según el funcionamiento de Google Play y RevenueCat.

## 8. Compartición de datos

La App **no vende** datos personales.

Los servicios descritos en el apartado 3 reciben los datos necesarios para sus funciones, entre ellos los siguientes:
- **Google Play** (procesamiento y verificación de compras).
- **RevenueCat** (gestión de suscripciones).

## 9. Derechos del usuario

Puedes:
- Borrar el almacenamiento local desinstalando la App o borrando sus datos desde Ajustes del dispositivo.
- Para cuestiones relacionadas con suscripciones, puedes gestionarlas desde Google Play.

Si deseas ejercer derechos o realizar consultas sobre privacidad, puedes escribir a: **psicotecnicostropa@gmail.com**.

## 10. Menores

La App no está dirigida específicamente a menores. Si eres padre/madre o tutor/a y crees que un menor ha proporcionado información personal, contacta con el desarrollador.

## 11. Cambios en esta política

Esta política puede actualizarse para reflejar cambios funcionales o legales. La fecha de “Última actualización” indicará la versión vigente.
