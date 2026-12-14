import { GetDocumentsCount } from "@/db/document";
import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from "react-native";
import EmptyStats from "./EmptyStats";
import NonEmpty from "./NonEmpty";

const HomeLayOut = () => {
    const db = useSQLiteContext();
    const [Count, setCount] = useState(0);

    async function fetchCounts() {
        try {
            const documentsCount = await GetDocumentsCount(db);
            setCount(documentsCount);
        } catch (error) {
            console.error("Failed to fetch counts:", error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchCounts();
            return () => {
                fetchCounts();
            };
        }, [])
    );

    return (
        <View style={styles.container}>
            {Count > 0 ?
                <NonEmpty />
                :
                <EmptyStats />
            }
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})

export default HomeLayOut