export type DurationMode = "AUTOMATIC" | "TIME" | "GOAL";

export interface EndpointCoverageV1Entry {
  hits: number;
  method: string;
  path: string;
  status?: number;
  tags: string[];
}

export interface EndpointCoverageV1 {
  entries: EndpointCoverageV1Entry[];
}

export interface EndpointCoverage {
  V1: EndpointCoverageV1;
}

export interface EndpointLatencyV1Entry {
  buckets: number[];
  hits: number[];
  method: string;
  path: string;
  tags: string[];
}

export interface EndpointLatencyV1 {
  entries: EndpointLatencyV1Entry[];
}

export interface EndpointLatency {
  V1: EndpointLatencyV1;
}

export interface GetApiRun {
  cli_command?: string[] | null;
  cli_command_secrets?: string[] | null;
  created_at?: string;
  duration_mode: DurationMode;
  endpoint_coverage?: EndpointCoverage;
  endpoint_latency?: EndpointLatency;
  has_request_stats?: boolean;
  html_report_sha?: string;
  junit_sha?: string;
  latency_p50_millis?: number;
  latency_p90_millis?: number;
  latency_p99_millis?: number;
  no_defects_endpoint_count?: number;
  passing_endpoint_count?: number;
  progress_percent: number;
  progress_sec: number;
  reports_zip_sha?: string;
  sarif_sha?: string;
  spec_source?:
    | "OPENAPI"
    | "HAR_OPENAPI"
    | "POSTMANCOLLECTION_OPENAPI"
    | "SWAGGERV2_OPENAPI"
    | "POSTMANCOLLECTION"
    | "REPLAY"
    | "UNKNOWN";
  status: "PENDING" | "RUNNING" | "COMPLETE" | "CANCELLED" | "FAILED";
  total_endpoint_count?: number;
  unauthed_endpoint_count?: number;
  unsuccessful_endpoint_count?: number;
  updated_at?: string;
  url?: string;
}

export interface RunPhase {
  duration?: number | null;
  elapsed_real_time?: number | null;
  ended_at?: string | null;
  failed?: boolean;
  finalizing_at?: string | null;
  msg?: string;
  pending_status?: string;
  phase_name?: string;
  preparing_at?: string | null;
  smoketesting_succeeded?: boolean | null;
  started_at?: string | null;
  status?: string;
  stopped?: boolean;
}

export interface RunPhaseCurrent {
  description?: string;
  duration?: number | null;
  elapsed_real_time?: number | null;
  ended_at?: string | null;
  failed?: boolean;
  finalizing_at?: string | null;
  msg?: string;
  name?: string;
  pending_status?: string;
  phase_name?: string;
  preparing_at?: string | null;
  smoketesting_succeeded?: boolean | null;
  started_at?: string | null;
  status?: string;
  stopped?: boolean;
  value?: number | null;
}

export interface RunGetSchemaWithMetadata {
  advanced_triage_run_valgrind?: boolean;
  api_run?: GetApiRun | null;
  base_testsuite_id?: number | null;
  branch_name?: string | null;
  build_id?: string;
  ci_type?: string | null;
  ci_url?: string | null;
  cli_version?: string | null;
  cputime?: number;
  created_at?: string;
  current_workers?: number;
  description?: string;
  desired_workers?: number;
  docker_pullable?: string;
  docker_registry_id?: number | null;
  docker_registry_url?: string;
  duration?: number | null;
  edges_covered?: number;
  elapsed_real_time?: number | null;
  ended?: boolean;
  ended_at?: string | null;
  failed?: boolean;
  fetched_docker_image_digest?: string;
  has_critical_errors?: boolean;
  interface_info?: Record<string, unknown>;
  is_deleted?: boolean;
  is_mayhem_bot?: boolean;
  is_pure_docker?: boolean;
  merge_base_branch_name?: string | null;
  n_behavior_crash_reports?: number;
  n_behavior_defects?: number;
  n_behavior_testcase_reports?: number;
  n_behavior_valgrind_errors?: number;
  n_crash_reports?: number;
  n_defects?: number;
  n_desired_cpu?: number;
  n_desired_memory?: number;
  n_exploitability_factors_passing?: number;
  n_exploitability_factors_total?: number;
  n_optimized_set_testcases?: number;
  n_regression_crash_reports?: number;
  n_regression_defect_reports?: number;
  n_regression_defects?: number;
  n_regression_testcase_reports?: number;
  n_regression_valgrind_errors?: number;
  n_starting_testcases?: number | null;
  n_testcase_reports?: number;
  n_total_cpu?: number;
  n_total_memory?: number;
  n_valgrind_errors?: number;
  name?: string;
  output_testsuite_id?: number | null;
  owner?: string;
  owner_name?: string;
  parent_revision?: string | null;
  pending?: boolean;
  phase?: RunPhaseCurrent | null;
  phases?: RunPhase[];
  project_name?: string;
  project_slug?: string;
  revision?: string | null;
  run_attributes?: Record<string, unknown> | null;
  run_id: number;
  run_number?: number;
  scm_commit_author?: string | null;
  scm_commit_author_email?: string | null;
  scm_commit_subject?: string | null;
  scm_remote_origin?: string | null;
  started?: boolean;
  started_at?: string | null;
  started_by?: string;
  stopped?: boolean;
  target_id: number;
  target_name?: string;
  target_slug?: string;
  task_id?: string;
  tests_per_second?: number;
  tests_run?: number;
  tests_run_honggfuzz?: number;
  tests_run_libfuzz?: number;
  tests_run_mfuzz?: number;
  tests_run_symexec?: number;
  updated_at?: string;
  user_testsuite_id?: number | null;
}

export type RunGet = RunGetSchemaWithMetadata;

export type TargetType = "code" | "api" | string;

export interface Target {
  created_at?: string;
  is_deleted?: boolean;
  latest_active_run?: RunGet;
  n_runs?: number;
  owner?: string;
  project_id?: number;
  project_slug?: string;
  slug?: string;
  target_id?: number;
  target_name: string;
  type?: TargetType;
  updated_at?: string;
  url?: string | null;
}

export interface TargetList {
  api_count?: number;
  code_count?: number;
  count?: number;
  targets?: Target[];
}
