import { selectedType } from "@/components/AddDocumentsPage";
import { SourceConfig } from "@/types";

export const WITHOUT_RECORDS_SOURCES: SourceConfig[] = [
    { ftsTable: "DocumentsSearch", baseTable: "Documents", label: "in Document", snippetCol: -1, directDocId: true },
    { ftsTable: "MedicinesSearch", baseTable: "Medicines", label: "in Medicines", snippetCol: -1, directDocId: false },
    { ftsTable: "LabTestsSearch", baseTable: "LabTests", label: "in Lab tests", snippetCol: -1, directDocId: false },
    { ftsTable: "BillingItemsSearch", baseTable: "BillingItems", label: "in Billing", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentNotesSearch", baseTable: "DocumentNotes", label: "in Notes", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentTagsSearch", baseTable: "DocumentTags", label: "in Tags", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentKeyPointsSearch", baseTable: "DocumentKeyPoints", label: "in Key points", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentProceduresSearch", baseTable: "DocumentProcedures", label: "in Procedures", snippetCol: -1, directDocId: false },
]

export const SOURCES: SourceConfig[] = [
    { ftsTable: "DocumentsSearch", baseTable: "Documents", label: "in Document", snippetCol: -1, directDocId: true },
    { ftsTable: "MedicinesSearch", baseTable: "Medicines", label: "in Medicines", snippetCol: -1, directDocId: false },
    { ftsTable: "LabTestsSearch", baseTable: "LabTests", label: "in Lab tests", snippetCol: -1, directDocId: false },
    { ftsTable: "BillingItemsSearch", baseTable: "BillingItems", label: "in Billing", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentNotesSearch", baseTable: "DocumentNotes", label: "in Notes", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentTagsSearch", baseTable: "DocumentTags", label: "in Tags", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentKeyPointsSearch", baseTable: "DocumentKeyPoints", label: "in Key points", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentProceduresSearch", baseTable: "DocumentProcedures", label: "in Procedures", snippetCol: -1, directDocId: false },
    { ftsTable: "RecordsSearch", baseTable: "Records", label: "in Records", snippetCol: 0, directDocId: false }
]

export const DocumentSearchSources: SourceConfig[] = [
    { ftsTable: "DocumentsSearch", baseTable: "Documents", label: "in Document", snippetCol: -1, directDocId: true },
    { ftsTable: "MedicinesSearch", baseTable: "Medicines", label: "in Medicines", snippetCol: -1, directDocId: false },
    { ftsTable: "LabTestsSearch", baseTable: "LabTests", label: "in Lab tests", snippetCol: -1, directDocId: false },
    { ftsTable: "BillingItemsSearch", baseTable: "BillingItems", label: "in Billing", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentNotesSearch", baseTable: "DocumentNotes", label: "in Notes", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentTagsSearch", baseTable: "DocumentTags", label: "in Tags", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentKeyPointsSearch", baseTable: "DocumentKeyPoints", label: "in Key points", snippetCol: -1, directDocId: false },
    { ftsTable: "DocumentProceduresSearch", baseTable: "DocumentProcedures", label: "in Procedures", snippetCol: -1, directDocId: false },
]

export const FILTER_OPTIONS = [
    { name: "Prescription", icon: "file-plus" },
    { name: "Prescription Receipt", icon: "shopping-bag" },
    { name: "Lab Report", icon: "thermometer" },
    { name: "Radiology Report", icon: "crosshair" },
    { name: "Medical Bill", icon: "dollar-sign" },
    { name: "Discharge Summary", icon: "external-link" },
    { name: "Referral Letter", icon: "corner-up-right" },
    { name: "Insurance Document", icon: "umbrella" },
    { name: "Consent Form", icon: "check-square" },
    { name: "Medical History Record", icon: "clock" },
    { name: "Other", icon: "archive" },
] as const

export const TEMPLATE_QUESTIONS = [
    "What medicines am I currently on?",
    "Summarize my last report",
    "What are my upcoming reminders?",
    "Show my recent prescriptions"
]


export const DosageUnitOptions = [
    { label: "mg", value: "mg" },
    { label: "ml", value: "ml" },
    { label: "tablet", value: "tablet" },
    { label: "drops", value: "drops" },
    { label: "puff", value: "puff" },
]

export const DurationUnitOptions = [
    { label: "days", value: "days" },
    { label: "weeks", value: "weeks" },
    { label: "months", value: "months" },
]
export const TypesOfDocuments: { label: string, value: selectedType }[] = [
    { label: "All", value: "All Types" },
    { label: "Prescription", value: "Prescription" },
    { label: "Prescription Receipt", value: "Prescription Receipt" },
    { label: "Lab Report", value: "Lab Report" },
    { label: "Radiology Report", value: "Radiology Report" },
    { label: "Medical Bill", value: "Medical Bill" },
    { label: "Discharge Summary", value: "Discharge Summary" },
    { label: "Referral Letter", value: "Referral Letter" },
    { label: "Insurance Document", value: "Insurance Document" },
    { label: "Consent Form", value: "Consent Form" },
    { label: "Medical History Record", value: "Medical History Record" },
    { label: "Other", value: "Other" }
]


export const Placehodlers = [
    "Search by document",
    "Search by doctor",
    "Search by hospital",
    "Search by medicine",
    "Search by Record"
]

export const Steps = [
    {
        title: "Every paper , in one place",
        subtitle: "Store prescriptions, lab reports and bills safely, and find them in seconds.",
        path: require("../assets/images/document.png")
    },
    {
        title: "Ask your health documents.",
        subtitle: "Chat with your records and get simple answers, in your language.",
        path: require("../assets/images/ai-chat.png")
    },
    {
        title: "Stay on top of your medicines.",
        subtitle: "Set reminders so you never miss a dose or a refill.",
        path: require("../assets/images/alarm-clock.png")
    },
    {
        title: "A clearer picture of your health, for every visit.",
        subtitle: "Generate a quick summary to share with your doctor.",
        path: require("../assets/images/doctors-orders.png")
    },
];

export const LanguageOptions = [
    "हिन्दी",
    "বাংলা",
    "English",
    "मराठी",
    "తెలుగు",
    "தமிழ்",
    "ગુજરાતી",
    "ಕನ್ನಡ",
    "മലയാളം",
    "ଓଡ଼ିଆ",
];

export const TYPE_COLORS = {
    'Prescription': '#3B82F6',
    'Prescription Receipt': '#06B6D4',
    'Lab Report': '#10B981',
    'Radiology Report': '#84CC16',
    'Medical Bill': '#F59E0B',
    'Discharge Summary': '#EF4444',
    'Referral Letter': '#8B5CF6',
    'Insurance Document': '#EC4899',
    'Consent Form': '#F97316',
    'Medical History Record': '#14B8A6',
    'Other': '#6B7280',
} as const;


export const CateGories = [
    'Visits',
    'Tests',
    'Bills',
    'Hospitals'
]

export const ShowAllTypesCateGories = [
    {
        title: 'Prescription',
        color: '#3B82F6'
    },
    {
        title: 'Prescription Receipt',
        color: '#06B6D4'
    },
    {
        title: 'Lab Report',
        color: '#10B981'
    },
    {
        title: 'Radiology Report',
        color: '#84CC16'
    },
    {
        title: 'Medical Bill',
        color: '#F59E0B',
    },
    {
        title: 'Discharge Summary',
        color: '#EF4444'
    },
    {
        title: 'Referral Letter',
        color: '#8B5CF6',
    },
    {
        title: 'Insurance Document',
        color: '#EC4899'
    },
    {
        title: 'Consent Form',
        color: '#F97316',
    },
    {
        title: 'Medical History Record',
        color: '#14B8A6'
    },
    {
        title: 'Other',
        color: '#6B7280'
    }
]

export const MON = [
    'Jan', 'Feb',
    'Mar', 'Apr',
    'May', 'Jun',
    'Jul', 'Aug',
    'Sep', 'Oct',
    'Nov', 'Dec'
]