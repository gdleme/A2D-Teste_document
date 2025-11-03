import { api } from './api';

import type {
  IListProjectsData,
  Project,
  ProjectDashboard,
  ProjectReport,
  Scope,
  UserProject
} from '@/schemas/Project';

export interface IProjectsParams {
  per?: number;
  page?: number;
  companyId?: string;
  projectIds?: string[];
}

export async function getProjects(params?: IProjectsParams): Promise<IListProjectsData[]> {
  const response = await api.get<IListProjectsData[]>('/projects', { params });

  return response.data;
}

export async function getProject(id: string): Promise<Project> {
  const { data } = await api.get(`/projects/${id}`);

  return data;
}

export async function createUsersProject(projectId: string, userIds: string[]) {
  return api.post('/projects/users', { projectId, userIds });
}

export async function createDepartmentsProject(projectId: string, departmentIds: string[]) {
  return api.post('/projects/departments', { projectId, departmentIds });
}

export async function downloadDocumentProject(url: string) {
  return api.get('/documents/download/' + url);
}

interface IUploadDocumentProject {
  taskId: string;
  document: File;
  projectId: string;
  documentId?: string;
}

export async function uploadDocumentProject({ projectId, ...data }: IUploadDocumentProject) {
  return api.postForm(`/documents/${projectId}`, data);
}
export async function deleteDocumentProject(url: string) {
  return api.delete(`/documents/delete/${url}`);
}

export async function getProjectRoles() {
  return api.get<{ id: string; name: string }[]>('/project-roles').then((res) => res.data);
}

export async function deleteUserProjectRole(projectId: string, userId: string) {
  return api.delete(`/projects/${projectId}/${userId}/user-project-roles`).then((res) => res.data);
}

interface ShareProjectByUserEmailProps {
  name: string;
  email: string;
  message: string;
  projectId: string;
  projectRole: string;
}

export async function shareProjectByUserEmail({
  projectId,
  ...data
}: ShareProjectByUserEmailProps) {
  return api.post(`/projects/${projectId}/share`, data).then((res) => res.data);
}

export interface IGetScopes {
  per?: number;
  page?: number;
  scopeIds?: string[];
}

export async function getScopes(params: IGetScopes) {
  return api.get<Scope[]>('/scopes', { params }).then((res) => res.data);
}
export interface IGetTasks {
  per?: number;
  page?: number;
  taskIds?: string[];
}

export async function getTasks(params: IGetTasks) {
  return api.get<{ id: string; title: string }[]>('/tasks', { params }).then((res) => res.data);
}

export async function getProjectByIdUsers(id: string) {
  const response = await api.get<UserProject[]>(`/projects/${id}/users`);

  return response.data;
}

export async function getProjectByIdReports(id: string) {
  const response = await api.get<ProjectReport[]>(`/projects/${id}/reports`);

  return response.data;
}

export interface IUpdateUserProject {
  role: string;
  userId: string;
  projectId: string;
  can_generate_reports: boolean;
}

export async function updateUserProject({ projectId, userId, ...params }: IUpdateUserProject) {
  return api.put(`/projects/${projectId}/${userId}/user-project`, params).then((res) => res.data);
}

export interface IDeleteUserProject {
  userId: string;
  projectId: string;
}

export async function deleteUserProject({ projectId, userId }: IDeleteUserProject) {
  return api.delete(`/projects/${projectId}/${userId}/user-project`).then((res) => res.data);
}

export interface IGetSquads {
  per?: number;
  page?: number;
  squadIds?: string[];
}

export async function getSquads(params: IGetSquads) {
  return api
    .get<{ id: string; name: string; leader: string }[]>('/squads', { params })
    .then((res) => res.data);
}

export interface IGetPaymentMethods {
  per?: number;
  page?: number;
  paymentMethodIds?: string[];
}

export async function getPaymentMethods(params: IGetPaymentMethods) {
  return api
    .get<{ id: string; title: string }[]>('/payment-methods', { params })
    .then((res) => res.data);
}

export interface IGetProtocols {
  per?: number;
  page?: number;
  protocolIds?: string[];
}

export async function getProtocols(params: IGetProtocols) {
  return api.get<{ id: string; code: string }[]>('/protocols', { params }).then((res) => res.data);
}

export interface IGetProjectByIdDashboard {
  id: string;
  endAt?: string;
  startAt?: string;
  serviceUF?: string;
}

export async function getProjectByIdDashboard({ id, ...params }: IGetProjectByIdDashboard) {
  return api.get<ProjectDashboard>(`/projects/${id}/dashboard`, { params }).then((res) => res.data);
}
