export interface Patient {
    id: number;
    user_id: number;
    historique_medic: string | null;
    facteurs_declenchants: string | null;
    created_at: string;
    updated_at: string;
    user?: {
        id: number;
        name: string;
        email: string;
        adresse: string | null;
        dateNaissance: string | null;
        sexe: 'M' | 'F' | 'Autre' | null;
        role: 'patient' | 'professionnel' | 'admin';
        created_at: string;
        updated_at: string;
    };
    bracelets?: Array<{
        id: number;
        patient_id: number;
        modele: string;
        date_activation: string;
        date_expir: string;
        created_at: string;
        updated_at: string;
    }>;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}