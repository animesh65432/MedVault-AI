import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Navbar: React.FC = () => {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.Container, { paddingTop: insets.top + 10 }]}>
            <View style={styles.IconContainer}>
                <Ionicons
                    name="heart"
                    size={scale(24)}
                    color="#173A30"
                />
            </View>
            <Text style={styles.text}>MedVault</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        paddingHorizontal: scale(20),
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(10)
    },
    IconContainer: {
        width: scale(38),
        height: vScale(38),
        borderRadius: scale(12),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: "#D6EC6A"
    },
    text: {
        fontFamily: "Aeonik-Bold",
        color: "#173A30",
        fontSize: scale(23)
    }
})

export default Navbar