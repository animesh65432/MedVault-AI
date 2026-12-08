import { Small } from '@/components/ui';
import { C } from '@/constants/theme';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Header from './Header';
import UploadCard from './UploadCard';

const NonEmpty: React.FC = () => {
    const { width } = useWindowDimensions();
    const tileW = (width - 32 - 12) / 2;
    const actions: { icon: keyof typeof Ionicons.glyphMap; label: string; sub: string; onPress: () => void }[] = [
        { icon: 'pulse', label: 'Doctor brief', sub: 'The whole file on one screen', onPress: () => { } },
        { icon: 'chatbubbles', label: 'Ask the records', sub: 'In any language', onPress: () => { } },
        { icon: 'shield-checkmark', label: 'Insurance', sub: 'Bills and claim packets', onPress: () => { } },
        { icon: 'share-social', label: 'Share with doctor', sub: 'A summary as PDF', onPress: () => { } },
    ];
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
                        <View style={styles.iconBox}><Ionicons name={a.icon} size={22} color={C.brand} /></View>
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
        backgroundColor: C.paper,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: C.line,
        padding: 14,
        gap: 8,
        elevation: 2,
    },
    pressed: { opacity: 0.85 },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: C.soft,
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