import { GetAllTimeLines } from '@/db/document'
import { useSQLiteContext } from 'expo-sqlite'
import React, { useEffect } from 'react'
import { StyleSheet, Text, View } from 'react-native'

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
    }, [])
    return (
        <View style={styles.Container}>
            <View>
                {CateGories.map((category, index) => (
                    <Text key={index}>{category}</Text>
                ))}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        display: "flex",
        flexDirection: "row"
    },
})

export default TimeLine