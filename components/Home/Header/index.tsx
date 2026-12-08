
import React, { useContext } from 'react';
import {
    StyleSheet,
    Text,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import UserIcon from '@/components/UserIcon';
import { C } from '@/constants/theme';
import { UserContext } from '@/context/User';
import { getFirstName } from '@/utils/getFirstName';
import { getGreeting } from '@/utils/getGreeting';
import { scale } from '@/utils/scale';

interface HeaderProps {
    patientName?: string;
    onPatientPress?: () => void;
}

export const getTodayDate = (): string => {
    const today = new Date();

    const date = today.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
    });

    const day = today.toLocaleDateString('en-IN', {
        weekday: 'long',
    });

    return `${date}, ${day}`;
};

const Header: React.FC<HeaderProps> = ({
    patientName = 'Ramesh Kulkarni (sample)',
    onPatientPress,
}) => {
    const { userName } = useContext(UserContext);
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingTop: insets.top + scale(20) }]}>

            {/* Top section */}
            <View style={styles.topRow}>
                <View style={styles.textContainer}>
                    <Text style={styles.dateText}>
                        {getTodayDate()}
                    </Text>

                    <Text style={styles.greetingText} numberOfLines={1}>
                        {getGreeting()}, {getFirstName(userName)}
                    </Text>
                </View>

                <UserIcon />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: C.brand,
        paddingHorizontal: scale(22),
        paddingBottom: scale(66),
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    textContainer: {
        flex: 1,
        gap: scale(8),
        marginRight: scale(12),
    },

    dateText: {
        fontFamily: 'Aeonik-Regular',
        fontSize: scale(15),
        color: C.soft,
    },

    greetingText: {
        fontFamily: 'Aeonik-Medium',
        fontSize: scale(28),
        color: C.onBrand,
    },

    patientSelector: {
        marginTop: scale(24),
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(10),
        alignSelf: 'flex-start',
        maxWidth: '100%',
        backgroundColor: C.brand2,
        paddingHorizontal: scale(14),
        paddingVertical: scale(11),
        borderRadius: scale(30),
    },

    patientText: {
        flexShrink: 1,
        fontFamily: 'Aeonik-Medium',
        fontSize: scale(14),
        color: C.onBrand,
    },
});

export default Header;
