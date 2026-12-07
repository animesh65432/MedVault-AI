import OnbStep from "@/components/OnbStep";
import { Btn, Card, Small } from "@/components/ui";
import { C } from "@/constants/theme";
import { UserContext } from "@/context/User";
import { fs } from "@/utils/fs";
import { scale } from "@/utils/scale";
import { vScale } from "@/utils/vScale";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const Permissions: React.FC = () => {
    const router = useRouter();
    const { requestCameraPermission, requestNotificationPermission, Cemera, Notification } = useContext(UserContext);
    const rows: { icon: keyof typeof Ionicons.glyphMap; title: string; why: string; ok: boolean; ask: () => void }[] = [
        { icon: 'camera-outline', title: 'Camera', why: 'To photograph prescriptions, reports and bills.', ok: Cemera, ask: requestCameraPermission },
        { icon: 'notifications-outline', title: 'Notifications', why: 'To ring when a medicine is due. Nothing else.', ok: Notification, ask: requestNotificationPermission },
    ];
    return (
        <OnbStep
            step={3}
            title="Two quick permissions"
            sub="MedVault asks only for what it needs. You can change these any time in your phone's settings."
            footer={
                <Btn
                    kind="pri"
                    label="Continue"
                    onPress={() => router.push("/Onboarding/GetStarted")}
                />
            }
            canBack
        >
            {rows.map(r => (
                <Card key={r.title} style={style.CardContainer}>
                    <View
                        style={style.IconContainer}
                    >
                        <Ionicons
                            name={r.icon}
                            size={scale(24)}
                            color={C.brand} />
                    </View>
                    <View style={style.TitleAndWhyContainer}>
                        <Text
                            style={style.heading}
                        >
                            {r.title}</Text>
                        <Small style={style.WhyText}>
                            {r.why}
                        </Small>
                    </View>
                    {r.ok ? <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}><Ionicons name="checkmark-circle" size={22} color={C.ok} /><Text style={{ color: C.ok, fontWeight: '700' }}>On</Text></View>
                        : <Pressable onPress={r.ask} accessibilityRole="button" style={{ backgroundColor: C.brand, borderRadius: 999, paddingHorizontal: 16, height: 40, justifyContent: 'center' }}><Text style={{ color: C.onBrand, fontWeight: '700' }}>Allow</Text></Pressable>}
                </Card>
            ))}
        </OnbStep>
    );
};

const style = StyleSheet.create({
    CardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(12)
    },
    IconContainer: {
        width: scale(46),
        height: vScale(46),
        borderRadius: scale(14),
        backgroundColor: C.soft,
        alignItems: 'center',
        justifyContent: 'center'
    },
    heading: {
        fontSize: fs(16),
        color: C.ink,
        fontFamily: 'Aeonik-Medium',
    },
    TitleAndWhyContainer: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: vScale(4)
    },
    WhyText: {
        color: C.ink,
        fontSize: fs(13),
        fontFamily: 'Aeonik-Regular',
    }
})

export default Permissions;