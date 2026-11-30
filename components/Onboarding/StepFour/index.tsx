import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ClockSvg from "../../../assets/images/alarm-clock.svg";

type Props = {
    skipToNextPage: () => void
}

const StepFour: React.FC<Props> = ({ skipToNextPage }) => {
    return (
        <View style={styles.container}>
            <Image
                source={require('../../../assets/images/icon.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="MedVault logo"
            />
            <View style={styles.illustration}>
                <ClockSvg
                    width="70%"
                    height="70%"
                    preserveAspectRatio="xMidYMid meet"
                />
                <Text style={styles.title}>Stay on top of your medicines</Text>
                <TouchableOpacity
                    style={styles.button}
                    accessibilityRole="button"
                    accessibilityLabel="Next"
                    onPress={skipToNextPage}
                >
                    <MaterialIcons name="arrow-forward-ios" size={fs(30)} color="#FFFFFF" />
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
        gap: scale(20),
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
        backgroundColor: '#1B3B36',
        padding: scale(14),
        borderRadius: scale(50),
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-end',
    }
});

export default StepFour