import { scale } from '@/utils/scale'
import React from 'react'
import { StyleSheet, View } from 'react-native'
import TimeLine from './Timeline'
import Title from './Title'

const Stats: React.FC = () => {
    return (
        <View style={styles.Container}>
            <Title />
            <TimeLine />
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        paddingHorizontal: scale(16),
        display: "flex",
        flexDirection: "column",
        gap: scale(8)
    }
})

export default Stats