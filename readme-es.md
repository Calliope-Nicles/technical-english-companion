# Multilingual Terminology Companion

[English](readme.md) · [中文](readme-cn.md) · **Español** · [日本語](readme-ja.md) · [한국어](readme-ko.md)

Lee las explicaciones de programación en un idioma y aprende los términos técnicos en otro mientras usas Codex o DeepSeek Harness (DSH) en tu Mac. Por defecto, las explicaciones siguen el idioma de la conversación y los términos aparecen en inglés.

**Código fuente v4.0.2** · [Instalar en Codex](#instalar-en-codex) · [Instalar en DSH](#instalar-en-dsh)

![Tres hojas apiladas ilustran el botón Deshacer. La ficha presenta stack con una definición en español y luego repite el término sin la definición.](assets/readme/term-cards-es.svg)

## Pruébalo

> En esta conversación, responde en español y usa el inglés para los términos técnicos. ¿Por qué el botón Deshacer revierte primero el último cambio?

**Ejemplo de respuesta**

> Cada cambio se guarda en un **stack** (último en entrar, primero en salir). Al pulsar Deshacer, la aplicación saca del **stack** el cambio más reciente.

Cada respuesta nueva define el término en su primera aparición. Si pides «Solo en esta respuesta, usa el coreano para los términos técnicos», la siguiente volverá al inglés. El código, los comandos, las rutas y las citas literales conservan su forma original.

## Instalar en Codex

Para instalar la aplicación en el Mac, abre `专业语言伴学-4.0.2.dmg`, arrástrala a Aplicaciones, ábrela desde allí y sigue el paso 3. Para crear la imagen de disco desde el repositorio de desarrollo, ejecuta `python3 scripts/build_codex_installer.py` en macOS 14 o posterior con Python 3 y Swift 6.

1. Para instalar desde el ZIP, descomprime `technical-english-companion-4.0.2.zip`. En la sección de complementos de Codex, añade como catálogo local la carpeta que contiene `.agents/plugins/marketplace.json`.
2. Desde **Multilingual Terminology Companion**, instala o actualiza `technical-english-companion`. Comprueba que esté activa la versión `4.0.2`. Si ya tenías el complemento, deja habilitado un solo origen.
3. En los ajustes de hooks, revisa y autoriza `UserPromptSubmit` y `SessionStart`. Ambos ejecutan `src/codex/settings.sh context` al enviar un mensaje o al compactar la conversación.

## Instalar en DSH

Conserva `dsh-plugin-technical-english-companion-4.0.2.tgz` sin descomprimir. Desde el repositorio de desarrollo, `python3 scripts/package_release.py` genera el ZIP para Codex y el archivo para DSH en `dist/release-4.0.2/`. Las versiones compatibles de DSH para Mac son `0.2.2-rc.1`, `0.2.2-rc.3` y `0.2.2-rc.5`. Cierra DSH, ejecuta lo siguiente en la carpeta de la descarga y vuelve a abrir la aplicación.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
```

Comprueba que la versión sea `4.0.2` y que el componente predeterminado `technical-english-companion` esté activo. Abre una conversación con tu modelo habitual y prueba el ejemplo anterior. Puedes desactivar el complemento desde la aplicación donde lo instalaste.

<details>
<summary>Usar un perfil aislado de DSH desde el terminal</summary>

Para un perfil de terminal independiente, sigue estos pasos.

1. Guarda `dsh-plugin-technical-english-companion-4.0.2.tgz` sin descomprimir.
2. En Terminal, sustituye la ruta de `DSH_HOME` por una carpeta de prueba independiente y la ruta del archivo por la de tu descarga.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. Comprueba que la lista incluya `dsh-plugin-technical-english-companion` y la versión `4.0.2`. Instalar el paquete no activa por sí solo la entrada dedicada.

Para usar la entrada predeterminada, conserva el modelo que ya tengas configurado, comprueba que el componente `technical-english-companion` esté en ejecución y abre una conversación nueva. Los pasos 4–7 son para la entrada dedicada.

4. Necesitas una conexión existente compatible con Responses API (interfaz de solicitudes y respuestas estructuradas) y una Credential reference (nombre de una credencial ya guardada por DSH). El inicio de sesión de la aplicación no garantiza estos requisitos. Sin una conexión y una referencia compatibles, esta entrada no puede utilizarse; no necesitas abrir otra cuenta.
5. Crea `$DSH_HOME/companion-test.yml` con el contenido siguiente. Sustituye la ruta por la de tu almacén existente, la dirección por la de tu servicio compatible y `EXISTING_CREDENTIAL_REFERENCE` por el nombre existente. `apiKeyEnv` recibe ese nombre, nunca la clave secreta. No copies el contenido del almacén.

```yaml
- id: credentials
  disabled: false
  config:
    path: "/absolute/path/to/existing/.credentials.yaml"
- id: agent-default-model
  config:
    provider: technical-english-companion-deepseek
    model: deepseek-flash
- id: technical-english-companion-responses
  config:
    baseURL: "https://api.deepseek.com"
    apiKeyEnv: EXISTING_CREDENTIAL_REFERENCE
```

6. Desde una carpeta de trabajo de prueba, ejecuta la primera pregunta. Las solicitudes reales se facturan en la cuenta existente. Esta entrada usa Flash con nivel High; acumula la respuesta completa antes de mostrarla y no añade llamadas automáticas de corrección.

```sh
companion_pkg="$DSH_HOME/profiles/headless/node_modules/dsh-plugin-technical-english-companion"
"$companion_dsh" headless \
  --patch "$companion_pkg/cordis.responses.patch.yml" \
  --patch "$DSH_HOME/companion-test.yml" \
  --json "Explica para qué sirve la caché. Solo explica; no uses herramientas."
```

7. La salida contiene eventos JSON. Copia el `sessionId` del evento `"type":"session"` al valor de `companion_session` y continúa con el segundo comando. Conserva los dos argumentos `--patch` en cada turno; deben preceder a `--json`. Usar la misma carpeta sin `--session-id` crea otra conversación.

```sh
companion_session="session-REPLACE_WITH_THE_RETURNED_ID"
"$companion_dsh" headless \
  --patch "$companion_pkg/cordis.responses.patch.yml" \
  --patch "$DSH_HOME/companion-test.yml" \
  --session-id "$companion_session" --json "Da otro ejemplo de cuándo actualizar la caché. Solo explica; no uses herramientas."
```

La entrada dedicada es `technical-english-companion-responses`; su configuración desactiva la entrada predeterminada. Este procedimiento verifica el uso por terminal, y no equivale a una prueba completa de la interfaz de escritorio.

</details>

## Ajustes de Codex en la barra de menús del Mac

<img src="assets/readme/menu-settings-es.svg" width="540" alt="Ajustes del ejemplo de Deshacer. Las anotaciones están activadas, las respuestas se dan en español y los términos en inglés.">

*El esquema traduce las etiquetas que aparecen en chino en la aplicación.*

La aplicación del DMG incluye la utilidad de la barra de menús. Si instalaste desde el ZIP, ejecuta estos comandos desde la carpeta descomprimida en macOS 14 o posterior con Python 3 y Swift 6. Si la utilidad anterior sigue abierta, ciérrala primero.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

Haz clic en la pitaya de la barra de menús. **专业语言标注** activa o desactiva las anotaciones, **正文语言** elige el idioma de las explicaciones y definiciones, y **专业语言** elige el de los nombres técnicos. Haz clic fuera para cerrar el panel. Codex aplicará los cambios al enviar el siguiente mensaje.

[Descargas y sumas de verificación de las versiones publicadas](https://github.com/Calliope-Nicles/technical-english-companion/releases) · [Licencia MIT](LICENSE)
