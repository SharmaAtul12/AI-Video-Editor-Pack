import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

/**
 * Get repository root from current file location.
 */
function getRepoRoot() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(__dirname, "..");
}

/**
 * Parse minimal YAML frontmatter (name, description) from a SKILL.md string.
 */
export function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const block = match[1];
  const nameMatch = block.match(/^name:\s*(.+)$/m);
  const descInline = block.match(/^description:\s*["']?(.+?)["']?\s*$/m);
  const hasDescKey = /^description:\s*/m.test(block);

  let description = "";
  if (descInline && !/^[>|]-?$/.test(descInline[1].trim())) {
    description = descInline[1].trim();
  } else if (hasDescKey) {
    // Handle multi-line YAML block scalar description
    const lines = block.split(/\r?\n/);
    const idx = lines.findIndex((l) => /^description:\s*/.test(l));
    const collected = [];
    for (let i = idx + 1; i < lines.length; i++) {
      if (/^\s+/.test(lines[i])) collected.push(lines[i].trim());
      else break;
    }
    description = collected.join(" ");
  }

  return {
    name: nameMatch ? nameMatch[1].trim().replace(/^["']|["']$/g, "") : "",
    description,
  };
}

/**
 * Validate canonical skills/ and parity across .agents/skills/, .claude/skills/, and .kiro/skills/.
 */
export function validateAllSkills(repoRoot = getRepoRoot()) {
  const canonicalRoot = path.join(repoRoot, "skills");
  const agentsRoot = path.join(repoRoot, ".agents", "skills");
  const claudeRoot = path.join(repoRoot, ".claude", "skills");
  const kiroRoot = path.join(repoRoot, ".kiro", "skills");

  const report = {
    ok: true,
    canonicalCount: 0,
    skills: [],
    errors: [],
    warnings: [],
    discovery: {
      antigravityCodex: { path: agentsRoot, count: 0, synced: true },
      claudeCode: { path: claudeRoot, count: 0, synced: true },
      kiro: { path: kiroRoot, count: 0, synced: true },
    },
  };

  if (!fs.existsSync(canonicalRoot)) {
    report.ok = false;
    report.errors.push(`Canonical directory missing: ${canonicalRoot}`);
    return report;
  }

  const dirs = fs
    .readdirSync(canonicalRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  report.canonicalCount = dirs.length;

  for (const dirName of dirs) {
    const skillMdPath = path.join(canonicalRoot, dirName, "SKILL.md");
    if (!fs.existsSync(skillMdPath)) {
      report.ok = false;
      report.errors.push(`Missing SKILL.md in skills/${dirName}`);
      continue;
    }

    const content = fs.readFileSync(skillMdPath, "utf8");
    const fm = parseFrontmatter(content);
    if (!fm || !fm.name || !fm.description) {
      report.ok = false;
      report.errors.push(`Invalid or incomplete YAML frontmatter in skills/${dirName}/SKILL.md`);
      continue;
    }

    if (fm.name !== dirName) {
      report.ok = false;
      report.errors.push(`Frontmatter name "${fm.name}" does not match folder "${dirName}"`);
    }

    // Check discovery sync parity
    for (const [key, root] of [
      ["antigravityCodex", agentsRoot],
      ["claudeCode", claudeRoot],
      ["kiro", kiroRoot],
    ]) {
      const targetMd = path.join(root, dirName, "SKILL.md");
      if (!fs.existsSync(targetMd)) {
        report.discovery[key].synced = false;
        report.warnings.push(`Skill "${dirName}" not synced to ${root} (run scripts/sync-skills)`);
      } else {
        report.discovery[key].count++;
        const targetContent = fs.readFileSync(targetMd, "utf8");
        if (targetContent !== content) {
          report.ok = false;
          report.discovery[key].synced = false;
          report.errors.push(`Drift detected in ${targetMd} vs canonical skills/${dirName}/SKILL.md`);
        }
      }
    }

    report.skills.push({
      name: fm.name,
      descriptionLength: fm.description.length,
    });
  }

  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const asJson = process.argv.includes("--json");
  const result = validateAllSkills();
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Canonical skills: ${result.canonicalCount}`);
    console.log(
      `Antigravity/Codex (.agents/skills): ${result.discovery.antigravityCodex.count} synced=${result.discovery.antigravityCodex.synced}`
    );
    console.log(
      `Claude Code (.claude/skills): ${result.discovery.claudeCode.count} synced=${result.discovery.claudeCode.synced}`
    );
    console.log(
      `Kiro IDE (.kiro/skills): ${result.discovery.kiro.count} synced=${result.discovery.kiro.synced}`
    );
    for (const w of result.warnings) console.log(`[WARN] ${w}`);
    for (const e of result.errors) console.log(`[FAIL] ${e}`);
    if (result.ok && result.warnings.length === 0) {
      console.log("[PASS] All skills valid and synced with zero drift.");
    }
  }
  process.exit(result.ok ? 0 : 1);
}
