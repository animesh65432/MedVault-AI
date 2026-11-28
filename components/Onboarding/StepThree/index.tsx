import { fs } from '@/utils/fs'
import { scale } from '@/utils/scale'
import { vScale } from '@/utils/vScale'
import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import ChatBotAISvg from "../../../assets/images/ai-chat.svg"

type Props = {
    skipToNextPage: () => void

}
const StepThree: React.FC<Props> = ({ skipToNextPage }) => {
    return (
        <View style={styles.container}>
            <Image
                source={require('../../../assets/images/icon.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="MedVault logo"
            />

            <View style={styles.illustration}>
                <ChatBotAISvg
                    width="100%"
                    height="100%"
                    preserveAspectRatio="xMidYMid meet"
                />
            </View>

            <Text style={styles.title}>Ask your health documents</Text>

            <TouchableOpacity
                onPress={skipToNextPage}
                style={styles.button}
                accessibilityRole="button"
                accessibilityLabel="Next"
            >
                <MaterialIcons name="arrow-forward-ios" size={fs(30)} color="#FFFFFF" />
            </TouchableOpacity>
        </View>
    );
};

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
    },
    title: {
        color: '#1B3B36',
        fontSize: fs(50),
        lineHeight: fs(60),
        fontFamily: 'Aeonik-Medium',
        marginBottom: scale(24),
        marginTop: vScale(20),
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

export default StepThree