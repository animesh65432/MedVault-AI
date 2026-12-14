import { C } from '@/constants/theme'
import { GetAllTimeLines } from '@/db/document'
import { fs } from '@/utils/fs'
import { vScale } from '@/utils/vScale'
import { useSQLiteContext } from 'expo-sqlite'
import React, { useEffect } from 'react'
import { StyleSheet, Text, View } from 'react-native'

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


const CateGories = [
    'Visits',
    'Tests',
    'Bills',
    'Hospitals'
]

const TimeLine: React.FC = () => {
    const db = useSQLiteContext()

    async function fetchData() {
        const startDate = new Date('2026-09-01');
        const endDate = new Date('2026-12-31');
        const timelines = await GetAllTimeLines(db, startDate, endDate);
    }

    useEffect(() => {
        fetchData();
    }, []);


    return (
        <View style={styles.Container}>
            <View style={styles.FirstColumn}>
                {CateGories.map((category, index) => (
                    <Text
                        key={index}
                        style={styles.text}
                    >
                        {category}
                    </Text>
                ))}
            </View>
            <View style={styles.SecondColumn}>
                <View></View>
                <View></View>
                <View></View>
                <View></View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        display: "flex",
        flexDirection: "row",
        backgroundColor: "white",
        padding: vScale(15),
        borderRadius: vScale(15),
        gap: vScale(20)
    },
    FirstColumn: {
        display: "flex",
        flexDirection: "column",
        gap: vScale(20),
    },
    text: {
        fontFamily: "Aeonik-Medium",
        color: C.brand2,
        fontSize: fs(17),
    },
    SecondColumn: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: vScale(20),
    }
})

export default TimeLine