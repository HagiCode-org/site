/**
 * Agent CLIs HagiCode supports today, in the order of the Docs support matrix
 * (repos/docs: related-software-installation/ai-agent-cli). The homepage never states how many there are;
 * it lists them. `key` matches the comparison-article slug prefix where one exists.
 *
 * Keep this list in step with the Docs matrix: add a row when Docs adds one, drop it when Docs retires one.
 */
export interface SupportedAgentCli {
  key: string
  name: string
}

export const SUPPORTED_AGENT_CLIS: readonly SupportedAgentCli[] = [
  { key: 'claude', name: 'Claude Code' },
  { key: 'codex', name: 'Codex' },
  { key: 'copilot', name: 'GitHub Copilot' },
  { key: 'opencode', name: 'OpenCode' },
  { key: 'hermes', name: 'Hermes' },
  { key: 'qoder', name: 'Qoder' },
  { key: 'kiro', name: 'Kiro' },
  { key: 'kimi', name: 'Kimi' },
  { key: 'antigravity', name: 'Antigravity' },
  { key: 'deepagents', name: 'DeepAgents' },
  { key: 'codebuddy', name: 'CodeBuddy' },
  { key: 'pi', name: 'Pi' },
  { key: 'omp', name: 'OMP' },
  { key: 'junie', name: 'Junie' },
  { key: 'dsh', name: 'DSH' },
  { key: 'grok-build', name: 'Grok Build' },
]
