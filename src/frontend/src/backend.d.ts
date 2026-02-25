import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PdfDocument {
    id: string;
    title: string;
    isPublished: boolean;
    publishDate: string;
    pdfUrl: string;
    category: PdfCategory;
}
export interface SiteSettings {
    siteTextBar: string;
    employmentLinkUrl: string;
    logoUrl: string;
    cmName: string;
    cmQuote: string;
    clientLoggingUrl: string;
}
export interface AboutSection {
    id: string;
    title: string;
    content: string;
    displayOrder: bigint;
}
export interface Officer {
    id: string;
    displayOrder: bigint;
    name: string;
    designation: string;
    photoUrl?: string;
}
export interface Service {
    id: string;
    title: string;
    displayOrder: bigint;
    shortDescription: string;
    iconUrl?: string;
    detailedContent: string;
}
export interface ContactInfo {
    email: string;
    address: string;
    phone: string;
}
export interface UserProfile {
    name: string;
}
export enum PdfCategory {
    employeeAssets = "employeeAssets",
    gradation = "gradation",
    tender = "tender"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createAboutSection(title: string, content: string, displayOrder: bigint): Promise<string>;
    createOfficer(name: string, designation: string, displayOrder: bigint, photoUrl: string | null): Promise<string>;
    createService(title: string, shortDescription: string, detailedContent: string, displayOrder: bigint, iconUrl: string | null): Promise<string>;
    deleteAboutSection(id: string): Promise<void>;
    deleteOfficer(id: string): Promise<void>;
    deletePdfDocument(id: string): Promise<void>;
    deleteService(id: string): Promise<void>;
    getAboutSections(): Promise<Array<AboutSection>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getContactInfo(): Promise<ContactInfo>;
    getOfficer(id: string): Promise<Officer | null>;
    getOfficers(): Promise<Array<Officer>>;
    getPublishedPdfs(category: PdfCategory): Promise<Array<PdfDocument>>;
    getService(id: string): Promise<Service | null>;
    getServices(): Promise<Array<Service>>;
    getSiteSettings(): Promise<SiteSettings>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateAboutSection(id: string, title: string, content: string, displayOrder: bigint): Promise<void>;
    updateContactInfo(info: ContactInfo): Promise<void>;
    updateOfficer(id: string, name: string, designation: string, displayOrder: bigint, photoUrl: string | null): Promise<void>;
    updatePdfDocument(id: string, title: string, category: PdfCategory, publishDate: string, isPublished: boolean, pdfUrl: string): Promise<void>;
    updateService(id: string, title: string, shortDescription: string, detailedContent: string, displayOrder: bigint, iconUrl: string | null): Promise<void>;
    updateSiteSettings(settings: SiteSettings): Promise<void>;
    uploadPdfDocument(title: string, category: PdfCategory, publishDate: string, isPublished: boolean, pdfUrl: string): Promise<string>;
}
