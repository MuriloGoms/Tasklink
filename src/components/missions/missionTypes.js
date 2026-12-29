export const missionTypes = {
  redes_sociais: { label: "Redes sociais", abbr: "RS" },
  videos: { label: "Vídeos", abbr: "VD" },
  pesquisa: { label: "Pesquisas", abbr: "PQ" },
  apps: { label: "Apps", abbr: "AP" },
  indique: { label: "Indique e ganhe", abbr: "IG" },
  especiais: { label: "Especiais", abbr: "★" },
};

export function getMissionType(type) {
  return missionTypes[type] ?? { label: type || "Missão", abbr: "M" };
}

// Filtros da tela Explorar Missões (value = mission_type salvo no banco)
export const missionCategories = [
  { label: "Todas", value: null },
  { label: "Redes Sociais", value: "redes_sociais" },
  { label: "Vídeos", value: "videos" },
  { label: "Pesquisas", value: "pesquisa" },
  { label: "Apps", value: "apps" },
  { label: "Indique e Ganhe", value: "indique" },
  { label: "Especiais", value: "especiais" },
];

// Tipos que podem ser escolhidos ao criar uma missão
export const createMissionTypes = ["redes_sociais", "videos", "pesquisa", "apps"];

// Status (mission_status) -> texto e estilo do chip
export const missionStatuses = {
  OPEN: { label: "Aberta", variant: "default" },
  IN_PROGRESS: { label: "Em andamento", variant: "filled" },
  COMPLETED: { label: "Concluída", variant: "filled" },
  IN_REVIEW: { label: "Em análise", variant: "default" },
  PAUSED: { label: "Pausada", variant: "default" },
  DRAFT: { label: "Rascunho", variant: "default" },
};

// Filtros da tela Minhas Missões
export const statusFilters = [
  { label: "Todas", value: null },
  { label: "Em andamento", value: "IN_PROGRESS" },
  { label: "Concluídas", value: "COMPLETED" },
  { label: "Pausadas", value: "PAUSED" },
  { label: "Em análise", value: "IN_REVIEW" },
  { label: "Rascunhos", value: "DRAFT" },
];
