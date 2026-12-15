import { Small } from '@/components/ui';
import { C } from '@/constants/theme';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Header from './Header';
import UploadCard from './UploadCard';

const NonEmpty: React.FC = () => {
    const router = useRouter();

    const handle_to_redirect = (path: "/Chat" | "/Brief") => {
        router.push(path)
    };

    const actions: { icon: keyof typeof MaterialCommunityIcons.glyphMap; label: string; backgroundColor: string; Color: string; sub: string; onPress: () => void }[] = [
        { icon: 'heart-pulse', label: 'Doctor Brief', sub: 'The whole file on one screen', backgroundColor: "#FAECE7", Color: "#993C1D", onPress: () => handle_to_redirect("/Brief") },
        { icon: 'chat-processing', label: 'Ask the records', sub: 'In any language', backgroundColor: "#EEEDFE", Color: "#534AB7", onPress: () => handle_to_redirect("/Chat") },
        { icon: 'shield-check', label: 'Insurance', sub: 'Bills and claim packets', backgroundColor: "#E1F5EE", Color: "#0F6E56", onPress: () => { } },
        { icon: 'share-variant', label: 'Share with doctor', sub: 'A summary as PDF', backgroundColor: "#E6F1FB", Color: "#185FA5", onPress: () => { } },
    ]
    return (
        <ScrollView style={styles.Container}>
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
        </ScrollView>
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
        justifyContent: "center",
        marginTop: vScale(20)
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
