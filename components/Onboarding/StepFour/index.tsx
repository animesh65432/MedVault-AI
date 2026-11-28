import { OnboardingContext } from '@/context';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import React, { useContext } from 'react';
import { Image, StyleSheet, Text, View } from "react-native";
import { SwipeButton } from 'react-native-expo-swipe-button';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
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
                <SwipeButton
                    titleStyle={styles.buttonTittle}
                    circleSize={scale(64)}
                    circleBackgroundColor="#D9F99D"
                    borderRadius={scale(180)}
                    Icon={
                        <MaterialIcons
                            name="arrow-forward"
                            size={scale(26)}
                            color="#0D483F"
                        />
                    }
                    title="Swipe to get started"
                    underlayTitle="Welcome to MedVault AI"
                    underlayTitleStyle={{
                        color: "#FFFFFF",
                        fontSize: scale(14),
                        fontWeight: "600",
                    }}
                    containerStyle={{
                        backgroundColor: "#0D483F",
                        borderRadius: scale(180),
                    }}
                    onComplete={() => {
                        setOnboardingCompleteAndCache(true)
                    }}
                />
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
    button: {
        backgroundColor: '#1B3B36',
        padding: scale(14),
        borderRadius: scale(50),
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-end',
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
});

export default StepFour