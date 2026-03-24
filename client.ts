// https://app.mayhem.security/-/api-docs

import type { APIVersion, ProjectList, TargetList, UserList } from "./types/index.ts";

export class MayhemClient {
  private baseUrl: string;
  private token: string;

  constructor(baseUrl: string, token: string) {
    this.baseUrl = baseUrl;
    this.token = token;
  }

  async getApi(): Promise<APIVersion> {
    const res = await fetch(`${this.baseUrl}/api/`);
    return res.json();
  }

  async getProjectsForOwner(owner: string): Promise<ProjectList> {
    let more = true;
    let page = 0;
    const projects: Required<ProjectList> = { count: 0, projects: [] };
    while (more) {
      const res = await fetch(
        `${this.baseUrl}/api/v2/owner/${owner}/project?page=${page}`,
        {
          headers: {
            "X-Mayhem-Token": `token ${this.token}`,
          },
        },
      );

      const projectPage = await res.json() as ProjectList;
      if (!projectPage.projects || projectPage.projects.length === 0) {
        more = false;
        continue;
      }

      ++page;
      projects.count += projectPage.projects.length;
      projects.projects.push(...projectPage.projects);
    }

    return projects;
  }

  async getTargetsForOwner(owner: string): Promise<TargetList> {
    let more = true;
    let page = 0;
    const targets: Required<TargetList> = {
      api_count: 0,
      code_count: 0,
      count: 0,
      targets: [],
    };
    while (more) {
      const res = await fetch(
        `${this.baseUrl}/api/v2/owner/${owner}/target?page=${page}`,
        {
          headers: {
            "X-Mayhem-Token": `token ${this.token}`,
          },
        },
      );

      const targetPage = await res.json() as TargetList;
      if (!targetPage.targets || targetPage.targets.length === 0) {
        more = false;
        continue;
      }

      ++page;
      targets.api_count = targetPage.api_count ?? 0;
      targets.code_count = targetPage.code_count ?? 0;
      targets.count += targetPage.targets.length;
      targets.targets.push(...targetPage.targets);
    }

    return targets;
  }

  async getUsers(): Promise<UserList> {
    let more = true;
    let page = 0;
    const users: Required<UserList> = { count: 0, users: [] };
    while (more) {
      const res = await fetch(
        `${this.baseUrl}/api/v2/user?page=${page}`,
        {
          headers: {
            "X-Mayhem-Token": `token ${this.token}`,
          },
        },
      );

      const userPage = await res.json() as UserList;
      if (!userPage.users || userPage.users.length === 0) {
        more = false;
        continue;
      }

      ++page;
      users.count += userPage.users.length;
      users.users.push(...userPage.users);
    }

    return users;
  }
}
