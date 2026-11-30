import { fs } from '@/utils/fs'
import { scale } from '@/utils/scale'
import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'

type Props = {
    skipToNextPage: () => void
}

const StepFive: React.FC<Props> = ({ skipToNextPage }) => {
    return (
        <View style={styles.Container}>
            <Image
                source={require('../../../assets/images/icon.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="MedVault logo"
            />
            <Text style={styles.title}>A clearer picture of your health, for every visit</Text>
            <View style={styles.illustration}>
                <Image
                    source={require("../../../assets/images/Genrate-Summary.png")}
                    style={{ width: scale(300), height: scale(300) }}
                />
            </View>
            <TouchableOpacity
                style={styles.button}
                accessibilityRole="button"
                accessibilityLabel="Next"
                onPress={skipToNextPage}
            >
                <MaterialIcons name="arrow-forward-ios" size={fs(30)} color="#FFFFFF" />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        paddingHorizontal: scale(15),
    },
    logo: {
        width: scale(80),
        height: scale(80)
    },
    illustration: {
        flex: 1,
        alignItems: 'center',
        gap: scale(20),
    },
    button: {
        backgroundColor: '#1B3B36',
        padding: scale(14),
        borderRadius: scale(50),
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-end',
    },
    title: {
        color: '#1B3B36',
        fontSize: fs(47),
        lineHeight: fs(50),
        fontFamily: 'Aeonik-Medium',
        marginBottom: scale(24),
    }
})

export default StepFive  