import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ServiceId = string;
export type Timestamp = bigint;
export interface Metric {
    title: string;
    value: string;
    unit?: string;
}
export interface ContentItem {
    title: string;
    body: string;
    icon?: string;
}
export interface Service {
    id: ServiceId;
    keyCapabilities: Array<ContentItem>;
    metrics: Array<Metric>;
    tagline: string;
    name: string;
    createdAt: Timestamp;
    description: string;
    category: ServiceCategory;
}
export interface Practice {
    id: ServiceId;
    useCases: Array<ContentItem>;
    capabilities: Array<ContentItem>;
    tagline: string;
    name: string;
    createdAt: Timestamp;
    overview: string;
    technologies: Array<string>;
    benefits: Array<Metric>;
}
export enum ServiceCategory {
    strategic = "strategic",
    primary = "primary",
    technology = "technology",
    practice = "practice"
}
export interface backendInterface {
    getPractice(id: ServiceId): Promise<Practice | null>;
    getService(id: ServiceId): Promise<Service | null>;
    listPractices(): Promise<Array<Practice>>;
    listServices(category: ServiceCategory | null): Promise<Array<Service>>;
}
