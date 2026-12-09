import { C } from '@/constants/theme'
import { UserContext } from '@/context/User'
import { getFirstName } from '@/utils/getFirstName'
import { scale } from '@/utils/scale'
import { Ionicons } from '@expo/vector-icons'
import * as ImagePicker from 'expo-image-picker'
import { useRouter } from 'expo-router'
import React, { useContext } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

const UploadCard: React.FC = () => {
    const { userName } = useContext(UserContext);
    const router = useRouter();

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: false,
            quality: 1,
        });

        if (!result.canceled) {
            router.push({
                pathname: '/ShowDocument',
                params: {
                    fileUri: result.assets[0].uri,
                    fileName: `image_${Date.now()}.jpg`,
                    fileType: result.assets[0].mimeType || 'image/jpeg',
                },
            });
        }
    };

    return <View style={styles.card}>
        <Text style={styles.title}>Got new paperwork?</Text>
        <Text style={styles.body}>
            Scan a prescription, report or bill. MedVault reads it, dates it and files it for {getFirstName(userName)}.
        </Text>
        <View style={styles.actions}>
            <Pressable accessibilityRole="button" onPress={pickImage} style={[styles.button, styles.primary]}>
                <Ionicons name="scan-outline" size={scale(20)} color={C.lime} />
                <Text style={[styles.buttonText, { color: C.onBrand }]}>Scan</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => router.push("/UploadModal")} style={styles.button}>
                <Ionicons name="cloud-upload-outline" size={scale(20)} color={C.brand} />
                <Text style={styles.buttonText}>Upload</Text>
            </Pressable>
        </View>
    </View>
}

const styles = StyleSheet.create({
    card: {
        marginTop: -scale(35),
        marginHorizontal: scale(15),
        padding: scale(20),
        gap: scale(14),
        borderRadius: scale(24),
        backgroundColor: C.lime,
        elevation: 3,
    },
    title: {
        fontFamily: 'Aeonik-Bold',
        fontSize: scale(22),
        color: C.brand
    },
    body: {
        fontFamily: 'Aeonik-Medium',
        fontSize: scale(15),
        lineHeight: scale(21),
        color: C.brand
    },
    actions: {
        flexDirection: 'row',
        gap: scale(12)
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: scale(8),
        paddingVertical: scale(14),
        borderRadius: scale(30),
        borderWidth: 1.5,
        borderColor: C.brand,
    },
    primary: { backgroundColor: C.brand },
    buttonText: { fontFamily: 'Aeonik-Medium', fontSize: scale(16), color: C.brand },
})

export default UploadCard