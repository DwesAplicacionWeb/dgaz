# Dgaz · Guía y Diario Digestivo

Aplicación gratuita, sin anuncios, privada y **100 % sin conexión a internet** para acompañar una alimentación suave y reducir los gases y el malestar estomacal durante la quimioterapia.

Disponible en dos formatos dentro de este repositorio:
- **`android/`**: aplicación nativa Android (APK ligero, ~2,5 MB, Android 7.0 o superior).
- **`web/`**: versión web autónoma (basta abrir `web/index.html` en cualquier navegador, sin servidor ni instalación).

---

## Descargar e instalar en Android

1. Ve a la sección [**Releases (v1.1.0)**](https://github.com/DwesAplicacionWeb/dgaz/releases/latest) y descarga **`Dgaz.apk`**.
2. Ábrelo desde el móvil.
3. Si Android pide permiso para instalar desde esa app (Chrome, WhatsApp o Archivos), pulsa **Ajustes** → activa **«Permitir desde esta fuente»**.
4. Pulsa **Instalar** y **Abrir**.

## Qué incluye Dgaz

- **🍽️ Tabla de alimentos (105 recomendaciones en 10 grupos):** clasificados en *✅ Recomendados*, *⚠️ Con precaución / adaptados* y *❌ Evitar*, con buscador que ignora tildes, filtros por tolerancia/grupo, vista en tarjetas o tabla completa y botón **Limpiar filtros**.
- **📅 Menú semanal:** 7 días con 6 tomas pequeñas al día adaptadas a cocina casera, abriendo automáticamente el día actual (`Hoy`).
- **💡 Hábitos y señales de alarma:** 8 hábitos clave con checklist diario interactivo (aviso de sensibilidad al frío por oxaliplatino, seguridad frente a *Listeria*, pomelo/hierbas) y recuadro rojo de señales para avisar al equipo médico.
- **📓 Diario de comidas y malestar:**
  - Registro opcional de la **fecha de última dosis de quimioterapia** (tarjeta colapsable) para calcular automáticamente los días transcurridos.
  - Apunte por comida con **añadir rápido**, **momento sugerido según la hora**, **escala de malestar 0–10**, **síntomas concretos** y notas.
  - **Patrones detectados** automáticamente a partir de 2 registros (síntomas más frecuentes, malestar medio por tramo post-quimio `0–3 / 4–7 / 8+` y comidas recientes con malestar ≥ 6/10).
  - **Exportación e informes:** compartir resumen por **WhatsApp**, **Imprimir / Guardar PDF**, **Exportar CSV (Excel)** y **Copia de seguridad / Restaurar JSON**.
- **Accesibilidad:** botón **«A+ Letra grande»** en la cabecera y navegación inferior cómoda para móvil.

## Usar la versión web

Descarga el repositorio (o solo la carpeta `web/`) y haz doble clic en `web/index.html`. No requiere servidor ni conexión.

## Compilar la app Android desde el código fuente

Abre la carpeta `android/` en **Android Studio** o compila con Gradle (Android SDK 36, JDK 17+):

```powershell
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
gradle -p android assembleDebug
```

## Privacidad

Dgaz **no envía datos personales ni del diario a ningún servidor**. El permiso de internet se usa únicamente para comprobar si existe una nueva versión en GitHub Releases y descargarla si pulsas *Actualizar*. Todo el diario se guarda exclusivamente en el propio dispositivo (`localStorage` + `SharedPreferences` en Android).

## Aviso médico

Esta aplicación es una herramienta práctica de orientación basada en recomendaciones generales de nutrición oncológica (**ESPEN, SEOM, SEEN, NCI, ACS, MSKCC, EFSA/AESAN y Monash FODMAP**). **No sustituye las indicaciones del oncólogo ni de un dietista-nutricionista.**

