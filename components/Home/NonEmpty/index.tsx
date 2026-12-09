import { Small } from '@/components/ui';
import { C } from '@/constants/theme';
import { actions } from "@/utils/constants";
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Header from './Header';
import UploadCard from './UploadCard';

const NonEmpty: React.FC = () => {
    return (
        <View style={styles.Container}>
            <View style={styles.TopNavbar}>
                <Header />
                <UploadCard />
            </View>
            <View style={styles.BelowNavbar}>
                {actions.map(a => (
                    <Pressable
                        key={a.label}
                        onPress={a.onPress}
                        accessibilityRole="button"
                        style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
                    >
                        <View style={[styles.iconBox, { backgroundColor: a.backgroundColor }]}>
                            <MaterialCommunityIcons
                                name={a.icon}
                                size={scale(26)}
                                color={a.Color}
                            />
                        </View>
                        <View style={styles.titleAndSubtitle}>
                            <Text style={styles.label}>{a.label}</Text>
                            <Small style={{ fontSize: fs(15) }}>{a.sub}</Small>
                        </View>
                    </Pressable>
                ))}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        gap: scale(30),
    },
    TopNavbar: {
        display: "flex",
        flexDirection: "column"
    },
    BelowNavbar: {
        display: "flex",
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: scale(12),
        alignItems: 'center',
        justifyContent: "center"
    },
    tile: {
        width: '45%',
        height: vScale(150),
        backgroundColor: "#fdfcfc",
        borderRadius: scale(16),
        borderWidth: 1,
        borderColor: C.line,
        padding: scale(14),
        gap: scale(8),
        elevation: 2,
    },
    pressed: { opacity: 0.85 },
    iconBox: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(16),
        display: "flex",
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontFamily: "Aeonik-Medium",
        color: C.ink,
        fontSize: fs(17)
    },
    titleAndSubtitle: {
        display: "flex",
        flexDirection: "column",
        gap: scale(5),
    }
})

export default NonEmpty