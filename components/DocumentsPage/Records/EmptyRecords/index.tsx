import { fs } from '@/utils/fs'
import { scale } from '@/utils/scale'
import { vScale } from '@/utils/vScale'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const EmptyRecords: React.FC = () => {
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Image
                source={require("../../../../assets/images/records.png")}
                style={styles.image}
            />
            <Text style={styles.text}>No Records Found</Text>
            <TouchableOpacity
                style={styles.button}
                activeOpacity={0.85}
                onPress={() => router.push("/CreateRecord")}
            >
                <Ionicons name="add" size={fs(20)} color="white" />
                <Text style={styles.buttonText}>Create Record</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        display: "flex",
        gap: vScale(6),
    },
    text: {
        fontSize: fs(22),
        fontFamily: 'Aeonik-Medium',
        color: '#082e28',
    },
    image: {
        width: vScale(140),
        height: vScale(100)
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        gap: scale(6),
        backgroundColor: "#23423B",
        borderRadius: scale(30),
        paddingVertical: vScale(12),
        paddingHorizontal: scale(24),
        marginTop: vScale(15)
    },
    buttonText: {
        color: "white",
        fontFamily: "Aeonik-Medium",
        fontSize: fs(18),
    },
})

export default EmptyRecords