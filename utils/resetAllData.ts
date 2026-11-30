import AsyncStorage from '@react-native-async-storage/async-storage';
import { type SQLiteDatabase } from 'expo-sqlite';

export async function resetAllData(db: SQLiteDatabase) {
    try {
        await db.withTransactionAsync(async () => {
            // 1. Delete child tables first
            await db.execAsync(`
                DELETE FROM DoseLogs;
                DELETE FROM Reminders;
                DELETE FROM MedicineTiming;
                DELETE FROM Medicines;
                DELETE FROM DocumentTags;
                DELETE FROM DocumentNotes;
                DELETE FROM DocumentKeyPoints;
                DELETE FROM DocumentProcedures;
                DELETE FROM LabTests;
                DELETE FROM BillingItems;
                DELETE FROM RecordDocuments;
                DELETE FROM ChatMessages;
            `);

            // 2. Delete parent tables (triggers clean up FTS5 tables)
            await db.execAsync(`
                DELETE FROM Documents;
                DELETE FROM Records;
                DELETE FROM ChatRecords;
            `);

            // 3. Reset AUTOINCREMENT counters
            await db.execAsync(`DELETE FROM sqlite_sequence;`).catch(() => { });

            // 4. Rebuild FTS5 indexes to ensure zero leftover search data
            await db.execAsync(`
                INSERT INTO DocumentsSearch(DocumentsSearch) VALUES('rebuild');
                INSERT INTO DocumentTagsSearch(DocumentTagsSearch) VALUES('rebuild');
                INSERT INTO DocumentNotesSearch(DocumentNotesSearch) VALUES('rebuild');
                INSERT INTO DocumentKeyPointsSearch(DocumentKeyPointsSearch) VALUES('rebuild');
                INSERT INTO DocumentProceduresSearch(DocumentProceduresSearch) VALUES('rebuild');
                INSERT INTO MedicinesSearch(MedicinesSearch) VALUES('rebuild');
                INSERT INTO LabTestsSearch(LabTestsSearch) VALUES('rebuild');
                INSERT INTO BillingItemsSearch(BillingItemsSearch) VALUES('rebuild');
                INSERT INTO RecordsSearch(RecordsSearch) VALUES('rebuild');
            `);
        });

        await AsyncStorage.clear();

        console.log('All app data cleared successfully.');
    } catch (error) {
        console.error('Error resetting data:', error);
        throw error;
    }
}