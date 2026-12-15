import { C } from '@/constants/theme';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Navbar: React.FC = () => {
    const router = useRouter();
    return (
        <View style={styles.Container}>
            <TouchableOpacity
                onPress={() => router.back()}
                style={styles.backButton}
            >
                <MaterialIcons
                    name="keyboard-arrow-left"
                    size={scale(30)}
                    color={C.bg}
                />
            </TouchableOpacity>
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
        gap: scale(3)
    },
    textContainer: {
        display: "flex",
        flexDirection: "column",
        gap: scale(1)
    },
    title: {
        fontSize: fs(34),
        fontFamily: "Aeonik-Medium",
        color: C.brand
    },
    description: {
        fontSize: fs(17),
        fontFamily: "Aeonik-Regular",
        color: C.muted
    },
    backButton: {
        backgroundColor: C.brand,
        width: scale(40),
        height: scale(40),
        borderRadius: scale(12),
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    }
})

export default Navbar