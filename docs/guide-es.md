# Multilingual Terminology Companion · Guía en español

[中文](../README.md) · [English](guide-en.md) · [日本語](guide-ja.md) · [한국어](guide-ko.md)

Esta extensión ayuda a aprender términos de desarrollo de software mientras usas Codex o DeepSeek Harness (DSH). La versión 4.0.0 está disponible para ambas herramientas en macOS.

Si vienes del identificador anterior `technical-terms-en-zh` o `dsh-plugin-technical-terms-en-zh`, desactívalo antes de activar `technical-english-companion` o `dsh-plugin-technical-english-companion`. Mantén una sola copia habilitada. Puedes conservar tu instalación habitual y seguir el procedimiento siguiente en un entorno independiente.

## Descargas para macOS

Descarga el ZIP para Codex o el archivo .tgz para DSH. [Descargas de v4.0.0](https://github.com/Calliope-Nicles/technical-english-companion/releases/tag/v4.0.0)

## Cómo funciona

Por defecto, la explicación y las definiciones siguen el idioma de la conversación y los términos técnicos se escriben en inglés. Puedes elegir ambos idiomas por separado. Por ejemplo, con narración en español y términos en japonés, la primera mención puede ser `キャッシュ (almacén temporal de datos)`. El resto de las menciones de esa respuesta usan `キャッシュ`. La primera mención de la siguiente respuesta vuelve a incluir la definición.

Usa «en esta conversación» para mantener una elección y «solo en esta respuesta» para cambiar temporalmente cualquiera de los dos idiomas. Después de un cambio temporal, vuelve la elección de la conversación o el valor predeterminado. Una conversación nueva empieza con los valores predeterminados. El código, los comandos, las rutas y las citas literales se conservan tal como están.

## Instalar en Codex para Mac

1. Obtén y descomprime el ZIP común `technical-english-companion-4.0.0.zip`. El archivo `.tgz` está destinado únicamente a DSH.
2. En el apartado de complementos de Codex, añade un mercado de complementos usando la ruta absoluta de la carpeta descomprimida. Debe contener `.codex-plugin/plugin.json` y `.agents/plugins/marketplace.json`.
3. Busca el origen `Multilingual Terminology Companion` e instala `technical-english-companion`. Comprueba la versión `4.0.0` y que esté habilitado. Mantén habilitado un solo origen de este complemento.
4. En la configuración de hooks, revisa y autoriza `UserPromptSubmit` y `SessionStart`. Ambos ejecutan `src/codex/settings.sh context` para cargar tus preferencias.
5. Abre una conversación nueva para comprobar el resultado.

Para usar el menú **语言**, ejecuta estos comandos desde la carpeta descomprimida en macOS 14 o posterior con Python 3 y Swift 6. El menú permite elegir ambos idiomas y activar o desactivar las anotaciones.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/术语设置.app"
```

Documentación oficial de Codex: [empaquetado e instalación local](https://developers.openai.com/plugins/build/plugins) y [revisión de hooks](https://learn.chatgpt.com/docs/hooks).

## Instalar en DSH para Mac

El paquete admite la instalación en DSH `0.2.2-rc.1` y `0.2.2-rc.3` en macOS. Usa el archivo `.tgz` sin descomprimirlo; la instalación por enlace a una carpeta puede no resolver la interfaz del anfitrión.

Para la aplicación de escritorio, sustituye la ruta por la de tu descarga, ejecuta el comando y reinicia DSH.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
```

Para un perfil de terminal independiente, sigue estos pasos.

1. Guarda `dsh-plugin-technical-english-companion-4.0.0.tgz` sin descomprimir.
2. En Terminal, sustituye la ruta de `DSH_HOME` por una carpeta de prueba independiente y la ruta del archivo por la de tu descarga.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. Comprueba que la lista incluya `dsh-plugin-technical-english-companion` y la versión `4.0.0`. Instalar el paquete no activa por sí solo la entrada dedicada.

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

## Probar el uso

> En esta conversación, responde en español y usa el japonés para los términos técnicos. Explica cómo funciona la caché y cuándo se actualiza.

Comprueba que la narración y las definiciones estén en español, que los términos elegidos estén en japonés y que cada término conserve el mismo nombre en el resto de la respuesta. Puedes cambiar temporalmente el idioma de los términos:

> Solo en esta respuesta, usa términos en inglés. Da un ejemplo de cuándo actualizar la caché.

La siguiente pregunta normal vuelve a usar términos en japonés. En cada respuesta, la primera mención incluye una definición.

## Desactivar o desinstalar

En Codex, usa el interruptor o la acción de desinstalación del complemento. Para quitar el paquete del perfil de prueba de DSH, usa el siguiente comando en la misma terminal. Abre una conversación nueva para comprobar el resultado.

```sh
"$companion_dsh" plugin --profile headless remove dsh-plugin-technical-english-companion
```

Para dejar de usar la entrada dedicada, omite ambos argumentos `--patch` en las conversaciones nuevas. Después de quitar el paquete, no vuelvas a cargar `cordis.responses.patch.yml` ni la configuración que selecciona su proveedor.

El complemento utiliza el modelo y la cuenta que ya tengas configurados. No crea una cuenta adicional ni guarda su propio historial de conversaciones, vocabulario o progreso. Licencia: [MIT](../LICENSE).
