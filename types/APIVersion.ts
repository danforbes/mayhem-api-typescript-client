export interface MayhemBuildVersion {
  build_date?: string | null;
  build_number?: number | null;
  build_type: string;
  commit_hash?: string | null;
  major: number;
  minor: number;
  patch: number;
}

export interface APIVersion {
  atlassian_client_id?: string | null;
  atlassian_enabled: boolean;
  build_version: MayhemBuildVersion;
  environment: string;
  name: string;
  offline: boolean;
  public: boolean;
  version: string;
}
