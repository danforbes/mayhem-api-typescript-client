import type { RunGetSchemaWithMetadata, TargetType } from "./Target.ts";

export type AccessLevel = "PRIVATE" | "AUTHENTICATED" | "PUBLIC";

export interface Project {
  access_level?: AccessLevel;
  allow_concurrent_runs?: boolean | null;
  created_at?: string;
  default_branch?: string | null;
  has_api_run?: boolean;
  has_code_run?: boolean;
  is_deleted?: boolean;
  latest_active_run?: RunGetSchemaWithMetadata;
  n_defects_active_high?: number;
  n_defects_active_low?: number;
  n_defects_active_medium?: number;
  n_defects_fixed_high?: number;
  n_defects_fixed_low?: number;
  n_defects_fixed_medium?: number;
  namespace?: string;
  namespace_name?: string;
  owner?: string;
  owner_id?: number;
  owner_name?: string;
  project_id?: number;
  project_name: string;
  prune_backlog?: boolean;
  public_badge_share?: boolean;
  repository_url?: string | null;
  settings?: Record<string, unknown>;
  slug?: string;
  testcase_limit_enabled?: boolean | null;
  updated_at?: string;
}

export interface ProjectList {
  count?: number;
  projects?: Project[];
}

export interface ProjectTarget {
  blocks_covered: number;
  blocks_total: number;
  crash_reports_count: number;
  defects_active_high: number;
  defects_active_low: number;
  defects_active_medium: number;
  defects_count: number;
  exploitability_factors_passing: number;
  exploitability_factors_total: number;
  latency_p50_millis: number;
  latency_p90_millis: number;
  latency_p99_millis: number;
  lines_covered: number;
  lines_total: number;
  no_defects_endpoint_count: number;
  optimized_testsuite_size: number;
  owner: string;
  passing_endpoint_count: number;
  project_slug: string;
  run_ended: boolean;
  run_failed: boolean;
  run_number?: number | null;
  run_started: boolean;
  run_started_at?: string | null;
  run_stopped: boolean;
  target_id: number;
  target_name: string;
  target_slug: string;
  target_type: TargetType;
  testcase_reports_count: number;
  total_endpoint_count: number;
  unauthed_endpoint_count: number;
  unsuccessful_endpoint_count: number;
}

export interface ProjectTargets {
  api_targets_total: number;
  code_targets_total: number;
  targets: ProjectTarget[];
  targets_total: number;
}
