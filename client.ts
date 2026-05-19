// https://app.mayhem.security/-/api-docs

import type {
  APIVersion,
  DefectList,
  ProjectList,
  TargetList,
  UserList,
} from "./types/index.ts";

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
        projects.count = projectPage.count ?? projects.projects.length;
        continue;
      }

      ++page;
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
        targets.api_count = targetPage.api_count ??
          targets.targets.filter((t) => t.type === "api").length;
        targets.code_count = targetPage.code_count ??
          targets.targets.filter((t) => t.type === "code").length;
        targets.count = targetPage.count ?? targets.targets.length;
        continue;
      }

      ++page;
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
        users.count = userPage.count ?? users.users.length;
        continue;
      }

      ++page;
      users.users.push(...userPage.users);
    }

    return users;
  }

  async getDefectsForOwner(owner: string): Promise<DefectList> {
    let more = true;
    let page = 0;
    const defects: Required<DefectList> = {
      api_count: 0,
      code_count: 0,
      count: 0,
      defects: [],
    };
    while (more) {
      const res = await fetch(
        `${this.baseUrl}/api/v2/owner/${owner}/defect?page=${page}`,
        {
          headers: {
            "X-Mayhem-Token": `token ${this.token}`,
          },
        },
      );

      const defectPage = await res.json() as DefectList;
      if (!defectPage.defects || defectPage.defects.length === 0) {
        more = false;
        defects.api_count = defectPage.api_count ??
          defects.defects.filter((d) => d.source === "api").length;
        defects.code_count = defectPage.code_count ??
          defects.defects.filter((d) => d.source === "code").length;
        defects.count = defectPage.count ?? defects.defects.length;
        continue;
      }

      ++page;
      defects.defects.push(...defectPage.defects);
    }

    return defects;
  }

  async getDefectsForOwnerAndProject(
    owner: string,
    project: string,
  ): Promise<DefectList> {
    let more = true;
    let page = 0;
    const defects: Required<DefectList> = {
      api_count: 0,
      code_count: 0,
      count: 0,
      defects: [],
    };
    while (more) {
      const res = await fetch(
        `${this.baseUrl}/api/v2/owner/${owner}/project/${project}/defect?page=${page}`,
        {
          headers: {
            "X-Mayhem-Token": `token ${this.token}`,
          },
        },
      );

      const defectPage = await res.json();
      if (!defectPage.defects || defectPage.defects.length === 0) {
        more = false;
        defects.api_count = defectPage.api_count ??
          defects.defects.filter((d) => d.source === "api").length;
        defects.code_count = defectPage.code_count ??
          defects.defects.filter((d) => d.source === "code").length;
        defects.count = defectPage.count ?? defects.defects.length;
        continue;
      }

      ++page;
      defects.defects.push(...defectPage.defects);
    }

    return defects;
  }
}
