import OnbStep, { Check } from "@/components/OnbStep";
import { Btn, Card } from "@/components/ui";
import { C } from "@/constants/theme";
import { fs } from "@/utils/fs";
import { scale } from "@/utils/scale";
import { vScale } from "@/utils/vScale";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const POINTS: [keyof typeof Ionicons.glyphMap, string, string][] = [
    ['phone-portrait-outline', 'Stays on your phone', 'Records, photos and reminders are stored on this phone. There is no MedVault account or server.'],
    ['sparkles-outline', 'Read by AI when you ask', 'Pages are sent to Anthropic\'s Claude to be read, and the text goes with your questions. Nothing else leaves the phone.'],
    ['medkit-outline', 'Not a doctor', 'MedVault explains your papers; it can make mistakes and never replaces medical advice.'],
];

const Consent: React.FC = () => {
    const router = useRouter();
    const [a, setA] = useState(false);
    const [b, setB] = useState(false);

    return <OnbStep
        step={2}
        title="Your records, your control"
        sub="Before you add anything, here is how MedVault handles it."
        footer={
            <Btn
                kind="pri"
                label="I agree"
                disabled={!a || !b}
                onPress={() => router.push("/Onboarding/permissions")}
            />
        }
        canBack
    >
        <Card style={styles.CardContainer}>
            {POINTS.map(([icon, h, t]) => (
                <View key={h} style={styles.PointContainer}>
                    <View style={styles.IconContainer}>
                        <Ionicons
                            name={icon}
                            size={scale(20)}
                            color={C.brand}
                        />
                    </View>
                    <View style={styles.PointTextContainer}>
                        <Text style={styles.heading}>{h}</Text>
                        <Text style={styles.text}>{t}</Text>
                    </View>
                </View>
            ))}
        </Card>
        <Check on={a} onPress={() => setA(!a)}>
            <Text style={styles.CheckText}>
                I understand MedVault uses AI that can make mistakes, and that it isn't medical advice.
            </Text>
        </Check>
        <Check
            on={b}
            onPress={() => setB(!b)}
        >
            <Text style={styles.CheckText}>
                I agree to the Privacy policy and Terms of use,
                and I'll only add other people's records with their consent.
            </Text>
        </Check>
    </OnbStep>
}

const styles = StyleSheet.create({
    CardContainer: {
        gap: scale(14),
        padding: scale(18),
    },
    PointContainer: {
        flexDirection: 'row',
        gap: scale(12)
    },
    IconContainer: {
        width: scale(40),
        height: vScale(40),
        borderRadius: scale(12),
        backgroundColor: C.soft,
        alignItems: 'center',
        justifyContent: 'center'
    },
    PointTextContainer: {
        flex: 1,
        gap: vScale(4)
    },
    heading: {
        color: C.ink,
        fontSize: fs(18),
        fontFamily: 'Aeonik-Medium',
        lineHeight: fs(18) * 1.3,
    },
    text: {
        color: C.muted,
        fontSize: fs(15),
        lineHeight: fs(15) * 1.4,
        fontFamily: 'Aeonik-Regular',
    },
    CheckText: {
        color: C.ink,
        fontSize: fs(16),
        lineHeight: scale(17),
        fontFamily: 'Aeonik-Regular',
    }
})

export default Consent;