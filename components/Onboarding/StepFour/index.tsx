import { OnboardingContext } from '@/context';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { MaterialIcons } from '@expo/vector-icons';
import React, { useContext } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ClockSvg from "../../../assets/images/alarm-clock.svg";


const StepFour: React.FC = () => {
    const { setOnboardingCompleteAndCache } = useContext(OnboardingContext)
    return (
        <View style={styles.container}>
            <Image
                source={require('../../../assets/images/icon.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="MedVault logo"
            />
            <Text style={styles.title}>Stay on top of your medicines</Text>
            <View style={styles.illustration}>
                <ClockSvg
                    width="70%"
                    height="70%"
                    preserveAspectRatio="xMidYMid meet"
                />
                <TouchableOpacity
                    style={styles.button}
                    activeOpacity={0.85}
                    onPress={() => setOnboardingCompleteAndCache(true)}
                >
                    <Text style={styles.buttonText}>Get Started</Text>

                    <MaterialIcons name="arrow-forward" size={scale(22)} color="white" />
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: scale(15),
        paddingBottom: scale(24),
    },
    logo: {
        width: scale(80),
        height: scale(80),
    },
    illustration: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: scale(50),
    },
    title: {
        color: '#1B3B36',
        fontSize: fs(50),
        lineHeight: fs(60),
        fontFamily: 'Aeonik-Medium',
        marginBottom: scale(24),
    },
    buttonTittle: {
        fontFamily: "Aeonik-Medium",
        color: "#FFFFFF"
    },
    heading: {
        color: "#0D483F",
        fontSize: scale(28),
        fontWeight: "700",
    },
    subtitle: {
        color: "#6E827B",
        fontSize: scale(15),
        lineHeight: scale(23),
        textAlign: "center",
    },
    button: {
        width: "90%",
        alignSelf: "center",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: scale(12),
        padding: scale(20),
        borderRadius: scale(30),
        backgroundColor: "#0D483F",
        elevation: 4,
        shadowColor: "#0D483F",
        shadowOpacity: 0.25,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: fs(22),
        fontFamily: "Aeonik-Medium",
    },
    arrowCircle: {
        width: scale(30),
        height: scale(30),
        borderRadius: scale(15),
        backgroundColor: "#D9F99D",
        alignItems: "center",
        justifyContent: "center",
    },
});

export default StepFour