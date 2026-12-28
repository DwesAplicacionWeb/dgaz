# Dgaz · App Android

Aplicación Android nativa (APK) sin conexión a internet ni publicidad, pensada para llevar en el móvil la **guía de alimentos**, el **menú semanal**, los **hábitos** y el **diario de comidas y malestar**.

## Instalar en el móvil Android

El archivo listo para instalar es:

**`Dgaz.apk`** (en esta misma carpeta)

### Pasos para instalarlo
1. Copia `Dgaz.apk` al móvil (por ejemplo, enviándolo por WhatsApp a tu propio chat, por cable USB o subiéndolo a Google Drive).
2. Abre el archivo `Dgaz.apk` desde el móvil.
3. Si Android muestra un aviso de seguridad, pulsa **Ajustes** y activa **«Permitir desde esta fuente»** para la app desde la que lo abres (WhatsApp, Archivos o Chrome).
4. Pulsa **Instalar** y luego **Abrir**.

La app aparecerá en el cajón de aplicaciones con el nombre **Dgaz** y un icono verde con un cuenco y una hoja.

## Qué incluye en Android

- **Navegación inferior cómoda para móvil**: `Alimentos`, `Menú`, `Hábitos` y `Diario`.
- **Vista en tarjetas por defecto** en la sección de Alimentos (y botón para cambiar a **Tabla completa**).
- **Botón «A+ Letra grande»** en la parte superior para facilitar la lectura.
- **Compartir resumen (WhatsApp)**: genera un resumen legible de la última dosis de quimioterapia y los últimos registros para enviarlo al médico o a la familia.
- **Imprimir / Guardar en PDF**: abre el diálogo nativo de impresión de Android para imprimir la tabla de alimentos, el menú semanal o el informe del diario.
- **Exportar CSV y copia de seguridad JSON**: mediante el menú nativo de compartir de Android.
- **Restaurar copia JSON**: abre el selector nativo de documentos del teléfono.
- **Guardado automático doble**: los datos se almacenan en privado en el móvil (`localStorage` + `SharedPreferences`).

## Cómo volver a compilar desde Android Studio

Puedes abrir la carpeta `dieta-quimio-android` directamente en Android Studio o ejecutar desde terminal:

```powershell
$env:JAVA_HOME = 'C:\Program Files\Android\Android Studio\jbr'
$env:ANDROID_HOME = '$env:LOCALAPPDATA\Android\Sdk'
.\gradle-9.5.0\bin\gradle.bat assembleDebug
```

## Aviso médico

Esta aplicación es una herramienta práctica de apoyo. No sustituye las indicaciones del equipo oncológico ni de un dietista-nutricionista.

