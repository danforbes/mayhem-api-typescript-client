export interface Defect {
  branch: string;
  created_at: string;
  cwe_description: string;
  cwe_link: string;
  cwe_number: number;
  cwe_type: string;
  defect_class: string;
  defect_class_full_description: string;
  defect_class_name: string;
  defect_class_short_description: string;
  defect_number: number;
  description: string;
  first_seen: string;
  from_valgrind: boolean;
  jira_issue_id: string;
  jira_issue_url: string;
  last_seen: string;
  last_seen_run_id: number;
  last_seen_run_number: number;
  project_slug: string;
  severity: number;
  severity_level: string;
  source: string;
  state: string;
  target_slug: string;
  title: string;
  type: string;
  updated_at: string;
}

export interface DefectList {
  api_count: number;
  code_count: number;
  count: number;
  defects: Defect[];
}
