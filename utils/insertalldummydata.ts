import data from "@/data.json"
import { create_document } from "@/db/document"
import { SQLiteDatabase } from "expo-sqlite"

type DummyRow = {
    title: string
    type: string
    IsPdf: boolean;
    Category: string,
    Allergies: string,
    risk_level?: string
    patient_name?: string
    date: string
    SourceFilePath: string
    Hash: string
    [key: string]: any
}

export async function seedDummyData(db: SQLiteDatabase) {
    const rows = data as DummyRow[]

    let inserted = 0
    let failed = 0

    for (const row of rows) {
        try {
            const {
                title,
                type,
                IsPdf,
                SourceFilePath,
                Hash,
                Allergies,
                Category,
                CreatedAt,
                UpdatedAt,
                ...rest
            } = row

            const doc = {
                title,
                type,
                document_metadata: rest,
                Allergies,
                Category
            }

            await create_document(db, doc as any, SourceFilePath, Hash, IsPdf)
            inserted++
        } catch (error) {
            failed++
            console.error(`Failed to insert row "${row.title}":`, error)
        }
    }

    console.log(`Seed complete: ${inserted} inserted, ${failed} failed`)
}