export function readJsonFromLocalStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJsonToLocalStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore (e.g. private mode / quota / blocked)
  }
}

export const CURRENT_PROJECT_KEY = '__global_pms_currentProject';

export type CurrentProject = {
  id?: string;
  name?: string;
};

export function readCurrentProject(): CurrentProject {
  return readJsonFromLocalStorage<CurrentProject>(CURRENT_PROJECT_KEY, {});
}

export function writeCurrentProject(project: CurrentProject): void {
  writeJsonToLocalStorage(CURRENT_PROJECT_KEY, project);
}

