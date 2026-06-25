#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const SQUAD_NAME = 'Toque-de-Wisky';
const PACK_DIR = path.resolve(__dirname, '..');
const CWD = process.cwd();

const DIRS_TO_COPY = [
  'agents',
  'audits',
  'checklists',
  'data',
  'knowledge',
  'rules',
  'sops',
  'tasks',
  'templates',
  'workflows',
];

const FILES_TO_COPY = [
  'squad.yaml',
  'README.md',
  'AGENTS.md',
];

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function main() {
  const args = process.argv.slice(2);

  // Resolve target: --dir <path> or default squads/<SQUAD_NAME>
  let targetDir;
  const dirFlag = args.indexOf('--dir');
  if (dirFlag !== -1 && args[dirFlag + 1]) {
    targetDir = path.resolve(CWD, args[dirFlag + 1]);
  } else {
    targetDir = path.join(CWD, 'squads', SQUAD_NAME);
  }

  const isDryRun = args.includes('--dry-run');
  const force = args.includes('--force');

  if (args.includes('--help') || args.includes('-h')) {
    console.log(`
Toque de Wisky — instalador do squad

Uso:
  npx @toque-de-wisky/squad [opções]

Opções:
  --dir <caminho>   Pasta de destino (padrão: squads/Toque-de-Wisky)
  --force           Sobrescreve arquivos existentes sem perguntar
  --dry-run         Simula a instalação sem copiar arquivos
  --help, -h        Exibe esta mensagem

Exemplos:
  npx @toque-de-wisky/squad
  npx @toque-de-wisky/squad --dir meus-squads/wisky
  npx @toque-de-wisky/squad --force
`);
    process.exit(0);
  }

  console.log('\n🥃 Toque de Wisky — Squad Lite para funis low-ticket\n');

  if (fs.existsSync(targetDir) && !force) {
    console.error(`❌  Destino já existe: ${targetDir}`);
    console.error('    Use --force para sobrescrever ou --dir para escolher outro caminho.\n');
    process.exit(1);
  }

  if (isDryRun) {
    console.log(`[dry-run] Destino: ${targetDir}`);
  }

  let fileCount = 0;

  for (const dir of DIRS_TO_COPY) {
    const src = path.join(PACK_DIR, dir);
    const dest = path.join(targetDir, dir);
    if (!fs.existsSync(src)) continue;
    if (!isDryRun) {
      copyRecursive(src, dest);
    }
    const count = countFiles(src);
    fileCount += count;
    const label = isDryRun ? '[dry-run] ' : '';
    console.log(`  ${label}✔  ${dir}/  (${count} arquivo${count !== 1 ? 's' : ''})`);
  }

  for (const file of FILES_TO_COPY) {
    const src = path.join(PACK_DIR, file);
    const dest = path.join(targetDir, file);
    if (!fs.existsSync(src)) continue;
    if (!isDryRun) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(src, dest);
    }
    fileCount++;
    const label = isDryRun ? '[dry-run] ' : '';
    console.log(`  ${label}✔  ${file}`);
  }

  console.log(`\n✅  ${isDryRun ? 'Simulação concluída' : 'Squad instalado'}: ${targetDir}`);
  console.log(`   ${fileCount} arquivos copiados.\n`);

  if (!isDryRun) {
    console.log('Próximos passos:');
    console.log(`  1. Abra ${targetDir}/squad.yaml para revisar o contrato.`);
    console.log('  2. Inicie com a Fase 01 (onboarding) no Claude Code:');
    console.log('     @wisky *onboarding\n');
  }
}

function countFiles(dir) {
  if (!fs.existsSync(dir)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      count += countFiles(full);
    } else {
      count++;
    }
  }
  return count;
}

main();
