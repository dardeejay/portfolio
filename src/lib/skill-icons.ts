import type { SimpleIcon } from "simple-icons";
import {
  siLangchain, siLanggraph, siOllama, siLmstudio, siModelcontextprotocol, siClaude,
  siHuggingface, siPytorch, siTensorflow, siScikitlearn, siPandas, siNumpy, siJupyter, siGooglecolab, siPlotly,
  siTypescript, siJavascript, siPython, siPhp,
  siNodedotjs, siNestjs, siExpress, siFastapi, siNextdotjs, siReact, siAstro, siDjango, siWordpress,
  siPostgresql, siMysql, siSupabase, siFirebase, siRedis, siPrisma, siPhpmyadmin,
  siDocker, siKubernetes, siLinux, siGit, siGithubactions, siCoolify, siGooglecloud, siPostman, siJest,
  siJira, siLinear, siTrello, siNotion, siObsidian, siDiscord,
  siGithub, siGitlab, siFigma, siMiro, siGoogle, siGooglemeet, siZoom,
} from "simple-icons";
// Brands simple-icons doesn't ship, taken from devicon (MIT).
import aws from "../assets/logos/aws.svg";
import azure from "../assets/logos/azure.svg";
import sqlServer from "../assets/logos/sql-server.svg";
import slack from "../assets/logos/slack.svg";
import youtrack from "../assets/logos/youtrack.svg";
import matplotlib from "../assets/logos/matplotlib.svg";

/** A simple-icons glyph, or a full-color SVG file. */
export type SkillIcon = SimpleIcon | ImageMetadata;

/**
 * Logos for skill names in `profile.ts`, keyed by the exact skill label.
 * Skills without an entry (concepts, or brands with no free logo) render as text.
 */
export const skillIcons: Record<string, SkillIcon> = {
  LangChain: siLangchain,
  LangGraph: siLanggraph,
  Ollama: siOllama,
  "LM Studio": siLmstudio,
  MCP: siModelcontextprotocol,
  "Claude Code": siClaude,
  "Hugging Face": siHuggingface,
  PyTorch: siPytorch,
  TensorFlow: siTensorflow,
  "scikit-learn": siScikitlearn,
  pandas: siPandas,
  NumPy: siNumpy,
  Jupyter: siJupyter,
  "Google Colab": siGooglecolab,
  Matplotlib: matplotlib,
  Plotly: siPlotly,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  PHP: siPhp,
  "Node.js": siNodedotjs,
  NestJS: siNestjs,
  Express: siExpress,
  FastAPI: siFastapi,
  "Next.js": siNextdotjs,
  React: siReact,
  "React Native": siReact,
  Astro: siAstro,
  Django: siDjango,
  WordPress: siWordpress,
  PostgreSQL: siPostgresql,
  "SQL Server": sqlServer,
  MySQL: siMysql,
  Supabase: siSupabase,
  Firebase: siFirebase,
  Redis: siRedis,
  Prisma: siPrisma,
  phpMyAdmin: siPhpmyadmin,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  Linux: siLinux,
  Git: siGit,
  GitHub: siGithub,
  GitLab: siGitlab,
  "GitHub Actions": siGithubactions,
  Coolify: siCoolify,
  AWS: aws,
  GCP: siGooglecloud,
  Azure: azure,
  Postman: siPostman,
  Jest: siJest,
  Jira: siJira,
  Linear: siLinear,
  YouTrack: youtrack,
  Trello: siTrello,
  Notion: siNotion,
  Obsidian: siObsidian,
  Figma: siFigma,
  Miro: siMiro,
  "Google Workspace": siGoogle,
  Slack: slack,
  Discord: siDiscord,
  "Google Meet": siGooglemeet,
  Zoom: siZoom,
};
