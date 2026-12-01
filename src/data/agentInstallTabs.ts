export type AgentInstallStep = {
  label?: string;
  language: "bash" | "text";
  code: string;
};

export type AgentInstallTab = {
  id: string;
  label: string;
  badge?: string;
  description: string;
  steps: AgentInstallStep[];
  note?: string;
};

export const agentInstallTabs: AgentInstallTab[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    badge: "Best supported",
    description:
      "Claude Code can install the Cyoda plugin from the Cyoda skills marketplace.",
    steps: [
      {
        label: "Run inside Claude Code",
        language: "text",
        code: `/plugin marketplace add Cyoda/cyoda-skills
/plugin install cyoda@cyoda
/reload-plugins`,
      },
      {
        label: "Then",
        language: "text",
        code: "Describe what you want to build. Claude Code picks the right Cyoda skill.",
      },
      {
        label: "Or call a skill directly",
        language: "text",
        code: `/cyoda:setup     install and start cyoda-go locally; connection status
/cyoda:design    design entities and workflows for your app
/cyoda:build     build and register entity models and workflows
/cyoda:compute   implement compute processors and criteria (gRPC)
/cyoda:test      smoke-test your running instance
/cyoda:debug     diagnose failures and browse entity history
/cyoda:auth      get tokens for a self-hosted cyoda-go
/cyoda:deploy    generate Docker Compose or Helm deploy artifacts
/cyoda:docs      look up Cyoda documentation`,
      },
    ],
  },
  {
    id: "codex",
    label: "Codex",
    description:
      "Codex can use Cyoda skills from its local agent skills directory.",
    steps: [
      {
        label: "Install locally",
        language: "bash",
        code: `git clone https://github.com/Cyoda/cyoda-skills.git ~/cyoda-skills
mkdir -p ~/.agents/skills
cp -R ~/cyoda-skills/cyoda/skills/* ~/.agents/skills/`,
      },
      {
        label: "Point the skills at their helper scripts",
        language: "bash",
        code: `# The skills run helper scripts as \${CLAUDE_PLUGIN_ROOT}/scripts/*.sh.
# Set it in the shell you start Codex from (for example in ~/.zshrc):
export CLAUDE_PLUGIN_ROOT=~/cyoda-skills/cyoda`,
      },
      {
        label: "Restart Codex",
        language: "text",
        code: "Restart Codex after installing or updating the skills. To update: git -C ~/cyoda-skills pull, then copy the skills again.",
      },
      {
        label: "Verify installation",
        language: "bash",
        code: `find ~/.agents/skills -maxdepth 2 -name SKILL.md -print
grep -R "^name:" ~/.agents/skills/*/SKILL.md`,
      },
      {
        label: "Expected skill names",
        language: "text",
        code: `name: auth
name: build
name: compute
name: debug
name: deploy
name: design
name: docs
name: setup
name: test`,
      },
      {
        label: "Use explicitly",
        language: "text",
        code: `$setup`,
      },
      {
        label: "Or ask naturally",
        language: "text",
        code: "Build a minimal Cyoda app with one entity, one workflow, criteria, processors and tests.",
      },
    ],
    note: "Codex should automatically use the relevant Cyoda skill when the request matches the skill description. If the skills do not appear in Codex, open the cloned cyoda-skills repository and ask Codex to read the relevant SKILL.md files directly before generating code. If a script call fails, tell Codex that ${CLAUDE_PLUGIN_ROOT} means ~/cyoda-skills/cyoda.",
  },
  {
    id: "gemini-cli",
    label: "Gemini CLI",
    description: "Gemini CLI can use Cyoda through a Gemini extension wrapper.",
    steps: [
      {
        label: "Link local extension",
        language: "bash",
        code: `git clone https://github.com/Cyoda/cyoda-skills.git
cd cyoda-skills/cyoda
gemini extensions link .`,
      },
      {
        label: "Then ask",
        language: "text",
        code: "Use the Cyoda skills to create a minimal workflow-backed application.",
      },
    ],
    note: "If the gemini extension wrapper is not present in your checkout yet, point Gemini at the Cyoda skills repository and ask it to read the relevant SKILL.md files.",
  },
  {
    id: "any-agent",
    label: "Any agent",
    badge: "Portable",
    description: "Any coding agent can use the Cyoda skills as context.",
    steps: [
      {
        label: "Point the agent at",
        language: "text",
        code: "https://github.com/Cyoda/cyoda-skills",
      },
      {
        label: "Ask it",
        language: "text",
        code: "Read the SKILL.md files under cyoda/skills, then generate a minimal Cyoda app with one entity, one workflow, criteria, processors and tests.",
      },
    ],
    note: "For agents without native skill/plugin support, reading the SKILL.md files directly is the portable option.",
  },
];
