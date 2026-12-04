import { C } from "@/constants/theme";
import { Steps } from "@/utils/constants";
import { fs } from "@/utils/fs";
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
    goTo: (index: number) => void;
    onSkip: () => void;
    onFinish: () => void;
    last: boolean;
    page: number;
};

const BelowNavbar: React.FC<Props> = ({ goTo, onSkip, onFinish, last, page }) => {
    const insets = useSafeAreaInsets();

    const handleNext = () => (last ? onFinish() : goTo(page + 1));

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom + vScale(18) }]}>
            <Pressable
                onPress={onSkip}
                disabled={last}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Skip onboarding"
                style={styles.skipButton}
            >
                <Text style={styles.skipText}>{last ? '' : 'Skip'}</Text>
            </Pressable>

            <View style={styles.dots}>
                {Steps.map((_, k) => (
                    <Pressable
                        key={k}
                        onPress={() => goTo(k)}
                        accessibilityLabel={`Slide ${k + 1}`}
                        hitSlop={8}
                        style={[
                            styles.dot,
                            { width: k === page ? scale(24) : scale(8), backgroundColor: k === page ? C.brand : C.line },
                        ]}
                    />
                ))}
            </View>

            <Pressable
                onPress={handleNext}
                accessibilityRole="button"
                accessibilityLabel={last ? 'Get started' : 'Next'}
                style={[styles.nextButton, { paddingHorizontal: last ? scale(22) : 0 }]}
            >
                {last ? <Text style={styles.nextText}>Get started</Text> : null}
                <Ionicons name="arrow-forward" size={scale(22)} color={C.lime} />
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: scale(20),
        paddingTop: vScale(12),
        gap: scale(12),
    },
    skipButton: {
        minWidth: scale(64),
        height: vScale(48),
        justifyContent: 'center',
    },
    skipText: {
        color: C.muted,
        fontSize: fs(16),
        fontFamily: 'Aeonik-Medium',
    },
    dots: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: scale(8),
    },
    dot: {
        height: scale(8),
        borderRadius: scale(4),
    },
    nextButton: {
        height: scale(52),
        minWidth: scale(52),
        borderRadius: scale(26),
        backgroundColor: C.brand,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: scale(8),
    },
    nextText: {
        color: C.onBrand,
        fontWeight: '700',
        fontSize: fs(16),
        fontFamily: 'Aeonik-Medium',
    },
});

export default BelowNavbar;