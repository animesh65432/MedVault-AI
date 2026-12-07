import { OnboardingContext } from '@/context';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const GetStarted: React.FC = () => {
    const { setOnboardingCompleteAndCache } = useContext(OnboardingContext);

    return (
        <View style={styles.container}>
            {/* Top row */}
            <View style={styles.topRow}>
                <FontAwesome6
                    name="pills"
                    size={scale(110)}
                    color="#E5484D"
                    style={styles.pillIcon}
                />
                <Ionicons
                    name="flask"
                    size={scale(115)}
                    color="#42A5E8"
                    style={styles.flaskIcon}
                />
            </View>

            {/* Center content */}
            <View style={styles.centerContent}>
                <Text style={styles.title}>All-in-one</Text>
                <Text style={styles.title}>Healthcare app</Text>

                <Text style={styles.subtitle}>
                    Your medical records, reports
                    {'\n'}and medicines, all in one place.
                </Text>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => setOnboardingCompleteAndCache(true)}
                    style={styles.button}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                    <Ionicons
                        name="arrow-forward"
                        size={scale(17)}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>
            </View>

            {/* Bottom row */}
            <View style={styles.bottomRow}>
                <MaterialCommunityIcons
                    name="heart-pulse"
                    size={scale(125)}
                    color="#EF5350"
                    style={styles.heartIcon}
                />
                <MaterialCommunityIcons
                    name="test-tube"
                    size={scale(95)}
                    color="#37A978"
                />
                <MaterialCommunityIcons
                    name="file-document"
                    size={scale(105)}
                    color="#6C9B8D"
                    style={styles.docIcon}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        justifyContent: 'space-between',
        paddingVertical: vScale(60),
        paddingHorizontal: scale(40),
        backgroundColor: "#F3F1E8"
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pillIcon: {
        marginLeft: -scale(15),
        transform: [{ rotate: '-25deg' }],
    },
    flaskIcon: {
        marginRight: -scale(15),
        transform: [{ rotate: '15deg' }],
    },
    centerContent: {
        width: '100%',
        alignItems: 'center',
        paddingHorizontal: scale(12),
    },
    title: {
        color: '#1B3B36',
        fontSize: fs(40),
        lineHeight: fs(46),
        fontFamily: 'Aeonik-Medium',
        textAlign: 'center',
    },
    subtitle: {
        color: '#84918B',
        fontSize: fs(18),
        lineHeight: fs(21),
        fontFamily: 'Aeonik-Regular',
        textAlign: 'center',
        marginTop: vScale(15),
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: scale(12),
        backgroundColor: '#1B3B36',
        paddingVertical: vScale(16),
        paddingHorizontal: scale(34),
        borderRadius: scale(50),
        marginTop: vScale(25),
        shadowColor: '#1B3B36',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 5,
    },
    buttonText: {
        color: '#FFFFFF',
        fontFamily: 'Aeonik-Medium',
        fontSize: fs(18),
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    heartIcon: {
        marginLeft: -scale(18),
        transform: [{ rotate: '-12deg' }],
    },
    docIcon: {
        marginRight: -scale(12),
        transform: [{ rotate: '12deg' }],
    },
});

export default GetStarted;