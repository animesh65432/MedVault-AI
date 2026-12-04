import { C } from '@/constants/theme'
import { fs } from '@/utils/fs'
import { scale } from '@/utils/scale'
import React from 'react'
import { Image, ImageSourcePropType, StyleSheet, Text, useWindowDimensions, View } from 'react-native'

type Props = {
    title: string,
    subtitle: string,
    imagePath: ImageSourcePropType,
}

const Step: React.FC<Props> = ({ imagePath, title, subtitle }) => {
    const { width } = useWindowDimensions();
    return (
        <View style={[styles.Container, { width }]}>
            <Image
                source={imagePath}
                resizeMode="contain"
                style={[styles.imageContainer, { width }]}
            />
            <View style={styles.textContainer}>
                <Text style={styles.title}>{title.replace(", ", ",\n")}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        paddingHorizontal: scale(24),
        justifyContent: 'center',
        gap: scale(22)
    },
    imageContainer: {
        height: scale(300),
        alignSelf: 'center'
    },
    textContainer: {
        display: "flex",
        flexDirection: "column",
        gap: scale(14)
    },
    title: {
        fontSize: scale(36),
        color: C.brand,
        fontFamily: "Aeonik-Medium",
        lineHeight: scale(40)
    },
    subtitle: {
        fontSize: fs(20),
        lineHeight: scale(24),
        color: C.muted,
        fontFamily: "Aeonik-Regular"
    }
})

export default Step