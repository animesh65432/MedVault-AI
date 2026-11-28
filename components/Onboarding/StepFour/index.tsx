import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import React from 'react';
import { Image, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import SwipeButton from 'rn-swipe-button';
import ClockSvg from "../../../assets/images/alarm-clock.svg";

const { width } = useWindowDimensions();

const StepFour: React.FC = () => {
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
                    width={width - scale(30)}
                    railBackgroundColor="#000000"
                    thumbIconBackgroundColor="#e6eaef"
                    thumbIconComponent={() => (
                        <MaterialIcons
                            name="favorite"
                            size={scale(24)}
                            color="#FFF"
                        />
                    )}
                    title=""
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
});

export default StepFour