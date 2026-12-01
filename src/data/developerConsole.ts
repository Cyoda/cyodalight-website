import upstream from './upstream.json';

// Versions come from src/data/upstream.json; bump them there after re-verifying.
const v = upstream.devConsole.version; // e.g. "0.5.0"
const download = (file: string) =>
  `https://github.com/cyoda/cyoda-dev-console/releases/download/v${v}/${file}`;

export const developerConsoleRelease = {
  name: 'Cyoda Developer Console',
  version: `v${v}`,
  versionNumber: v,
  status: 'Latest',
  platform: 'macOS and Linux',
  brewCommand: 'brew install --cask cyoda/cyoda/cyoda-dev-console',
  linuxInstallCommand:
    "curl --proto '=https' --tlsv1.2 -fsSL https://github.com/cyoda/cyoda-dev-console/releases/latest/download/install.sh | sh",
  repositoryUrl: 'https://github.com/cyoda/cyoda-dev-console',
  releasesUrl: 'https://github.com/cyoda/cyoda-dev-console/releases',
  releaseUrl: `https://github.com/cyoda/cyoda-dev-console/releases/tag/v${v}`,
  issuesUrl: 'https://github.com/cyoda/cyoda-dev-console/issues',
  appleSiliconDmgUrl: download(`cyoda-dev-console_${v}_aarch64.dmg`),
  intelDmgUrl: download(`cyoda-dev-console_${v}_x86_64.dmg`),
  linuxArm64AppImageUrl: download(`cyoda-dev-console_${v}_aarch64.AppImage`),
  linuxX64AppImageUrl: download(`cyoda-dev-console_${v}_amd64.AppImage`),
  windowsBuildUrl:
    'https://github.com/cyoda/cyoda-dev-console/blob/main/RELEASE.md#build-from-source-on-windows',
  pagePath: '/dev-console',
  canonicalUrl: 'https://cyoda.dev/dev-console',
  media: {
    poster: '/media/dev-console/dev-console-workflow-poster.webp',
    demoWebm: '/media/dev-console/dev-console-demo.webm',
    demoMp4: '/media/dev-console/dev-console-demo.mp4',
    workflowEditor: '/media/dev-console/dev-console-workflow-editor.webp',
    sourceEditor: '/media/dev-console/dev-console-source-editor.webp',
  },
} as const;

export const modelEditorMcp = {
  package: upstream.modelEditorMcp.npm,
  version: upstream.modelEditorMcp.version,
} as const;
