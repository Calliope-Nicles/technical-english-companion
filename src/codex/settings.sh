#!/bin/sh
set -eu

source_dir=$(CDPATH='' cd "$(dirname "$0")" && pwd)
settings_file=${2:-"$HOME/Library/Application Support/Multilingual Terminology Companion/codex-settings.plist"}

case "${1:-}" in
    window)
        exec /usr/bin/swift "$source_dir/TerminologySettings.swift" "$settings_file"
        ;;
    context) ;;
    *) printf 'Usage: settings.sh window|context\n' >&2; exit 1 ;;
esac

enabled=true
response_language=conversation
term_language=English

if [ -e "$settings_file" ]; then
    # Read one snapshot so a concurrent save cannot mix settings from different versions.
    # 读取同一份快照，避免并发保存时混用两个版本的设置。
    settings=$(/usr/bin/plutil -convert xml1 -o - "$settings_file")
    enabled=$(printf '%s' "$settings" | /usr/bin/plutil -extract enabled raw -expect bool -)
    response_language=$(printf '%s' "$settings" | /usr/bin/plutil -extract responseLanguage raw -expect string -)
    term_language=$(printf '%s' "$settings" | /usr/bin/plutil -extract terminologyLanguage raw -expect string -)
fi

check_language() {
    case "$1" in
        English|'Simplified Chinese'|Spanish|Japanese|Korean) ;;
        *) printf 'Unsupported terminology settings language.\n' >&2; exit 1 ;;
    esac
}

if [ "$response_language" = conversation ]; then
    response_language="the language of the user's natural conversation"
else
    check_language "$response_language"
fi
check_language "$term_language"

# Each turn states the current defaults explicitly, including after a change in a continuing chat.
# 每轮都明确当前默认值，使正在进行的聊天也能应用改动。
printf '# Multilingual Terminology Companion settings for this response\n\n'
printf 'This settings message supersedes earlier instructions from Multilingual Terminology Companion about whether to annotate terms and which language defaults to use. Explicit user instructions for the conversation or current response take precedence. When no applicable user preference specifies the response language, use %s for the narrative and glosses.\n' "$response_language"

if [ "$enabled" = false ]; then
    printf 'Terminology annotation is off for this response. Disregard earlier Multilingual Terminology Companion instructions about annotating terms or choosing a target terminology language. Follow the user’s formatting and terminology requests normally.\n'
else
    printf 'Terminology annotation is on for this response. Default to %s for selected technical names when the user has not specified a target language. Use these current defaults in place of the default languages in the shared rules below.\n\n' "$term_language"
    /bin/cat "$source_dir/../terminology.md"
fi
