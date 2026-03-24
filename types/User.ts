export interface NotificationPreferences {
  V1: {
    daily_defect_updates: boolean;
    free_events_and_training: boolean;
    weekly_project_summaries: boolean;
  };
}

export interface User {
  active: boolean;
  avatar: string;
  created_at: string;
  default_workspace_slug: string;
  email_address: string;
  email_verified: boolean;
  first_name: string;
  has_atlassian_auth: boolean;
  has_oauth_login: boolean;
  invite_date: string;
  invite_status: string;
  invited_by: string;
  is_admin: boolean;
  is_moderator: boolean;
  language: string;
  last_activity: string;
  last_login_at: string;
  last_name: string;
  last_seen_onboarding_at: string;
  last_seen_onboarding_version: number;
  location: string;
  max_active_runs: number;
  max_run_duration: number;
  notification_preferences: NotificationPreferences;
  owner: string;
  slug: string;
  status: string;
  updated_at: string;
  user_id: number;
  username: string;
}

export interface UserList {
  count?: number;
  users?: User[];
}
