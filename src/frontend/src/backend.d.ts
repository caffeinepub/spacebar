import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
}
export interface PortfolioProject {
    id: bigint;
    title: string;
    imagePath: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addDefaultPortfolioProjects(): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getAllPortfolioProjects(): Promise<Array<PortfolioProject>>;
    getCallerUserRole(): Promise<UserRole>;
    isCallerAdmin(): Promise<boolean>;
    reorderProjects(newOrder: Array<bigint>): Promise<void>;
    submitInquiry(name: string, email: string, message: string): Promise<void>;
    updateProjectTitle(projectId: bigint, newTitle: string): Promise<void>;
}
