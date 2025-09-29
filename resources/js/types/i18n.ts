/**
 * i18n Type Definitions
 */

export type LocaleCode = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

export interface LocaleInfo {
    name: string;
    native: string;
    flag: string;
    dir: Direction;
}

export interface LocaleData {
    current: LocaleCode;
    available: Record<LocaleCode, LocaleInfo>;
    dir: Direction;
    translations: TranslationStructure;
    fallback: TranslationStructure;
}

export interface TranslationStructure {
    common: CommonTranslations;
    auth: AuthTranslations;
    dashboard: DashboardTranslations;
    settings: SettingsTranslations;
    validation: ValidationTranslations;
    messages: MessageTranslations;
    table: TableTranslations;
    sidebar: SidebarTranslations;
    [key: string]: unknown;
}

export interface CommonTranslations {
    welcome: string;
    logout: string;
    login: string;
    register: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    update: string;
    create: string;
    search: string;
    filter: string;
    loading: string;
    error: string;
    success: string;
    warning: string;
    info: string;
    confirm: string;
    yes: string;
    no: string;
    back: string;
    next: string;
    previous: string;
    actions: string;
    language: string;
    english: string;
    arabic: string;
    settings: string;
    profile: string;
    dashboard: string;
    notifications: string;
    messages: string;
}

export interface AuthTranslations {
    email: string;
    password: string;
    remember_me: string;
    forgot_password: string;
    login_title: string;
    register_title: string;
    logout_success: string;
    login_success: string;
    invalid_credentials: string;
}

export interface DashboardTranslations {
    title: string;
    welcome_message: string;
    statistics: string;
    recent_activity: string;
    quick_actions: string;
    overview: string;
    reports: string;
    analytics: string;
}

export interface SettingsTranslations {
    general: string;
    appearance: string;
    language: string;
    notifications: string;
    privacy: string;
    security: string;
    account: string;
    preferences: string;
}

export interface ValidationTranslations {
    required: string;
    email: string;
    min: string;
    max: string;
    confirmed: string;
    unique: string;
}

export interface MessageTranslations {
    success: {
        created: string;
        updated: string;
        deleted: string;
        saved: string;
    };
    error: {
        general: string;
        not_found: string;
        unauthorized: string;
        server: string;
    };
    confirm: {
        delete: string;
        logout: string;
    };
}

export interface TableTranslations {
    no_data: string;
    showing: string;
    to: string;
    of: string;
    entries: string;
    search: string;
    sort_asc: string;
    sort_desc: string;
}

export interface SidebarTranslations {
    collapse: string;
    expand: string;
    home: string;
    users: string;
    products: string;
    orders: string;
    customers: string;
    inventory: string;
    reports: string;
    settings: string;
}

export interface PagePropsWithLocale extends Record<string, unknown> {
    locale: LocaleData;
}
