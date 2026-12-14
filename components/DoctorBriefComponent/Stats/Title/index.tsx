import { C } from '@/constants/theme'
import { fs } from '@/utils/fs'
import { scale } from '@/utils/scale'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const Title: React.FC = () => {
    return (
        <View style={styles.TextContainer}>
            <Text style={styles.title}>The Whole file on one line</Text>
            <Text style={styles.description}>Tap a dot open that document. Scroll Sideways for earlier months</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    TextContainer: {
        display: "flex",
        flexDirection: "column",
        gap: scale(3)
    },
    title: {
        fontFamily: 'Aeonik-Medium',
        fontSize: fs(19),
    },
    description: {
        fontFamily: 'Aeonik-Regular',
        fontSize: fs(14),
        color: C.scrim
    }
})

export default Title
