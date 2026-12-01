import UserIcon from '@/components/UserIcon';
import { UserNameContext } from '@/context/UserName';
import { fs } from '@/utils/fs';
import { getFirstName } from '@/utils/getFirstName';
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    remindersCount: number;
}

const Header: React.FC<Props> = ({ remindersCount }) => {
    const router = useRouter();
    const { userName } = useContext(UserNameContext);

    return (
        <View style={styles.container}>
            <View style={styles.NameContainer}>
                <UserIcon />
                <Text style={styles.greeting}>Hello,{getFirstName(userName)}</Text>
            </View>
            <TouchableOpacity
                style={styles.NotificationIconContainer}
                onPress={() => router.push("/Alerts")}
            >
                {remindersCount > 0 ?
                    <View
                        style={styles.dotIcon}
                    /> : null
                }
                <Image
                    source={require('../../../../assets/images/reminder.png')}
                    style={styles.logo}
                />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        display: 'flex',
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    greeting: {
        fontSize: fs(20),
        fontFamily: 'Aeonik-Bold',
        color: '#0D483F'
    },
    NameContainer: {
        display: 'flex',
        flexDirection: "row",
        alignItems: "center",
        gap: scale(10)
    },
    ProfilePic: {
        width: scale(35),
        height: vScale(35),
        borderRadius: scale(20)
    },
    NotificationIconContainer: {
        backgroundColor: "#e7e7e4",
        padding: scale(3),
        borderRadius: scale(22),
        display: 'flex',
        justifyContent: "center",
        alignItems: "center",
        position: "relative"
    },
    dotIcon: {
        position: "absolute",
        top: scale(4),
        right: scale(4),
        width: scale(8),
        height: scale(8),
        borderRadius: scale(4),
        backgroundColor: "#d80d28"
    },
    logo: {
        width: scale(35),
        height: vScale(35)
    }
})
export default Header