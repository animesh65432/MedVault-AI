import { C } from '@/constants/theme';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const STEPS = 3;

type Props = {
    step: number;
    title: string;
    sub?: string;
    children: ReactNode;
    footer: ReactNode;
    canBack?: boolean
}

const OnbStep: React.FC<Props> = ({ step, title, sub, children, footer, canBack }) => {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <KeyboardAvoidingView style={styles.Container}>
            <View style={[styles.topContainer, { paddingTop: insets.top + vScale(6) }]}>
                {canBack ?
                    <Pressable
                        onPress={() => router.back()}
                        hitSlop={10}
                        accessibilityLabel="Back"
                        style={styles.backButton}
                    >
                        <Ionicons
                            name="arrow-back"
                            size={scale(24)}
                            color={C.ink}
                        />
                    </Pressable> : <View style={{ width: scale(44) }} />
                }
                <View
                    style={styles.progressContainer}
                    accessibilityLabel={`Step ${step} of ${STEPS}`}
                >
                    {Array.from({ length: STEPS }, (_, i) =>
                        <View
                            key={i}
                            style={[
                                styles.progressBar,
                                {
                                    backgroundColor:
                                        i < step ? C.brand : C.line,
                                },
                            ]}
                        />)
                    }
                </View>
                <Text style={styles.subText}>{step}/{STEPS}</Text>
            </View>
            <ScrollView
                contentContainerStyle={styles.ScrollViewContainer}
                keyboardShouldPersistTaps="handled"
            >
                <View style={{ gap: 8 }}>
                    <Text style={styles.titleText}>{title}</Text>
                    {sub ? <Text style={styles.desText}>{sub}</Text> : null}
                </View>
                {children}
            </ScrollView>
            <View style={[styles.FooterContainer, { paddingBottom: insets.bottom + vScale(20) }]}>
                {footer}
            </View>
        </KeyboardAvoidingView>
    )
}

type CheckProps = {
    on: boolean;
    onPress: () => void;
    children: ReactNode;
};

export const Check: React.FC<CheckProps> = ({ on, onPress, children }) => (
    <Pressable
        onPress={onPress}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: on }}
        style={styles.CheckboxContainer}
    >
        <View style={[styles.Checkbox, on && styles.CheckboxOn]}>
            {on ? <Ionicons name="checkmark" size={scale(16)} color={C.lime} /> : null}
        </View>
        <View style={styles.CheckboxContent}>{children}</View>
    </Pressable>
);

const styles = StyleSheet.create({
    Container: {
        backgroundColor: C.bg,
        flex: 1
    },
    topContainer: {
        paddingHorizontal: scale(12),
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(8),
    },
    backButton: {
        width: scale(44),
        height: vScale(44),
        alignItems: 'center',
        justifyContent: 'center'
    },
    progressContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: scale(6),
    },
    progressBar: {
        flex: 1,
        height: vScale(5),
        borderRadius: scale(3),
    },
    subText: {
        width: 44,
        textAlign: 'right',
        color: C.muted,
        fontFamily: "Aeonik-Medium"
    },
    FooterContainer: {
        paddingHorizontal: scale(20),
        paddingTop: vScale(12),
        gap: scale(10),
        backgroundColor: C.bg,
    },
    ScrollViewContainer: {
        padding: scale(20),
        gap: scale(18)
    },
    titleText: {
        fontFamily: "Aeonik-Medium",
        fontSize: fs(30),
        lineHeight: scale(36),
        color: C.ink
    },
    desText: {
        fontFamily: "Aeonik-Medium",
        fontSize: fs(16),
        lineHeight: scale(20),
        color: C.muted
    },
    CheckboxContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: scale(12),
    },
    Checkbox: {
        width: scale(24),
        height: scale(24),
        borderRadius: scale(7),
        borderWidth: 2,
        borderColor: C.brand,
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: vScale(1),
        flexShrink: 0,
    },
    CheckboxOn: {
        backgroundColor: C.brand,
    },
    CheckboxContent: {
        flex: 1,
        minWidth: 0,
    },
})

export default OnbStep