import { C } from '@/constants/theme';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Navbar: React.FC = () => {
    const router = useRouter();
    return (
        <View style={styles.Container}>
            <AntDesign
                name="arrow-left"
                size={scale(26)}
                color={C.onBrand}
                onPress={() => router.back()}
            />
            <View style={styles.textContainer}>
                <Text style={styles.title}>Doctor brief</Text>
                <Text style={styles.description}>Everything in the folder , on one screen</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        display: "flex",
        flexDirection: "column",
        gap: scale(8),
        backgroundColor: C.brand,
        paddingHorizontal: scale(20),
        paddingTop: scale(30),
        paddingBottom: scale(15),
    },
    textContainer: {
        display: "flex",
        flexDirection: "column",
        gap: scale(3)
    },
    title: {
        fontSize: fs(28),
        fontFamily: "Aeonik-Bold",
        color: C.onBrand
    },
    description: {
        fontSize: fs(16),
        fontFamily: "Aeonik-Regular",
        color: C.okBg
    }
})

export default Navbar