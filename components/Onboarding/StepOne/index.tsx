import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FileSearch from "../../../assets/images/file-search.svg";

type Props = {
    skipToNextPage: () => void

}

const StepOne: React.FC<Props> = ({ skipToNextPage }) => {
    return (
        <View style={styles.container}>
            <Image
                source={require('../../../assets/images/icon.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="MedVault logo"
            />
            <View style={styles.topContainer}>
                <Text style={styles.title}>
                    All your medical documents in one secure place.
                </Text>
                <TouchableOpacity
                    onPress={skipToNextPage}
                    style={styles.button}
                >
                    <MaterialIcons
                        name="arrow-forward-ios"
                        size={fs(30)}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>
            </View>
            <View style={styles.illustration}>
                <FileSearch
                    width="100%"
                    height="100%"
                    preserveAspectRatio="xMidYMid meet"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: scale(15),
    },
    logo: {
        width: scale(80),
        height: scale(80),
    },
    title: {
        color: '#1B3B36',
        fontSize: fs(50),
        fontFamily: 'Aeonik-Medium',
        lineHeight: fs(50),
    },
    illustration: {
        flex: 1,
        alignItems: 'center',
        justifyContent: "flex-end",
    },
    button: {
        backgroundColor: "#1B3B36",
        padding: scale(14),
        borderRadius: scale(50),
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "flex-end"
    },
    topContainer: {
        display: "flex",
        flexDirection: "column",
        gap: scale(10)
    }
});

export default StepOne