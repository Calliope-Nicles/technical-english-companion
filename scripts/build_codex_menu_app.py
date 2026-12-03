#!/usr/bin/env python3
"""Build the macOS terminology menu app. 构建 macOS 术语菜单栏应用。"""

import argparse
import platform
import plistlib
import subprocess
import tempfile
from pathlib import Path


def main():
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output-dir', type=Path, default=root / 'dist/codex-menu')
    output = parser.parse_args().output_dir.resolve()
    app = output / '术语设置.app'
    if app.exists():
        parser.error('App already exists; choose a new --output-dir. 应用已存在，请选择新的输出目录。')

    output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='.build-', dir=output) as directory:
        staged_app = Path(directory) / app.name
        contents = staged_app / 'Contents'
        binary = contents / 'MacOS/TerminologySettings'
        binary.parent.mkdir(parents=True)

        info = {
            'CFBundleIdentifier': 'io.github.calliope-nicles.terminology-settings',
            'CFBundleName': '术语设置',
            'CFBundleExecutable': binary.name,
            'CFBundlePackageType': 'APPL',
            'CFBundleShortVersionString': '1.0.0',
            'CFBundleVersion': '1',
            'LSMinimumSystemVersion': '14.0',
            'LSUIElement': True,
        }
        with (contents / 'Info.plist').open('wb') as file:
            plistlib.dump(info, file)

        subprocess.run([
            '/usr/bin/swiftc', '-swift-version', '6', '-O',
            '-target', f'{platform.machine()}-apple-macos14.0',
            '-module-cache-path', str(Path(directory) / 'Modules'),
            '-o', str(binary), str(root / 'src/codex/TerminologySettings.swift'),
        ], check=True)
        subprocess.run(['/usr/bin/codesign', '--force', '--sign', '-', str(staged_app)], check=True)
        staged_app.rename(app)

    print(app)


if __name__ == '__main__':
    main()
