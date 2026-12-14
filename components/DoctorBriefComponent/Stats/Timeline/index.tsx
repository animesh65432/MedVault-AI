import { C } from '@/constants/theme'
import { GetAllTimeLines, GetDocumentMonthRange } from '@/db/document'
import { CateGories, ShowAllTypesCateGories } from '@/utils/constants'
import { fs } from '@/utils/fs'
import { scale } from '@/utils/scale'
import { vScale } from '@/utils/vScale'
import { router } from 'expo-router'
import { useSQLiteContext } from 'expo-sqlite'
import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import Svg, { Circle, Line, Rect, Text as SvgText } from 'react-native-svg'

type Months = Awaited<ReturnType<typeof GetAllTimeLines>>
type Doc = { id: number; title: string; type: string }

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const LABEL_W = scale(72), H = vScale(196), T = scale(6), B = scale(26)
const LH = (H - T - B) / CateGories.length
const colorOf = (type: string) => ShowAllTypesCateGories.find(t => t.title === type)?.color ?? '#6B7280'


const TimeLine: React.FC = () => {
    const db = useSQLiteContext()
    const ref = useRef<React.ComponentRef<typeof ScrollView>>(null)
    const [year, setYear] = useState<number | null>(null)
    const [range, setRange] = useState({ first: 0, last: 0 })
    const [shown, setShown] = useState(0)
    const [months, setMonths] = useState<Months>([])
    const [docs, setDocs] = useState<Doc[]>([])
    const [width, setWidth] = useState(0)

    useEffect(() => {
        let active = true
        const load = async () => {
            const { oldest, newest } = await GetDocumentMonthRange(db)
            const thisYear = new Date().getFullYear()
            const first = oldest ? Number(oldest.slice(0, 4)) : thisYear
            const last = newest ? Number(newest.slice(0, 4)) : thisYear
            const selected = year ?? last

            const data = await GetAllTimeLines(db, new Date(selected, 0, 1), new Date(selected, 11, 31))
            if (!active) return
            setRange({ first, last })
            setShown(selected)
            setMonths(data)
        }

        load().catch(e => console.log('Timeline error', e))
        return () => { active = false }
    }, [db, year])

    const monthW = Math.max(1, (width - LABEL_W) / 3)
    const W = monthW * months.length

    const open = (id: number) => {
        setDocs([])
        router.push({ pathname: '/document/[id]', params: { id: String(id) } })
    }

    const showList = async (month: string, category: string) =>
        setDocs(await db.getAllAsync<Doc>(
            `SELECT Id AS id, title, type FROM Documents
             WHERE substr(date, 1, 7) = ? AND Category = ? ORDER BY date DESC`,
            [month, category]
        ))


    return (
        <View onLayout={e => setWidth(e.nativeEvent.layout.width)} style={styles.Container}>
            <View style={styles.NumberTextContainer}>
                <Text
                    disabled={shown <= range.first}
                    onPress={() => setYear(shown - 1)}
                    style={[styles.TypesLabel, shown <= range.first && { opacity: 0.3 }]}>
                    ‹ {shown - 1}
                </Text>
                <Text style={styles.TypesLabel}>{shown}</Text>
                <Text
                    disabled={shown >= range.last}
                    onPress={() => setYear(shown + 1)}
                    style={[styles.TypesLabel, shown >= range.last && { opacity: 0.3 }]}>
                    {shown + 1} ›
                </Text>
            </View>
            <View style={styles.TopContainer}>
                <View style={{ width: LABEL_W, paddingTop: T, paddingLeft: scale(8), }}>
                    {CateGories.map(c => (
                        <View key={c} style={{ height: LH, justifyContent: 'center' }}>
                            <Text style={styles.CategoryLabel}>{c}</Text>
                        </View>
                    ))}
                </View>

                <ScrollView
                    ref={ref}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    onContentSizeChange={() => ref.current?.scrollToEnd({ animated: false })}
                >
                    <Svg width={W} height={H}>
                        {CateGories.map((c, i) => (
                            <Rect key={c} x={0} y={T + i * LH + 3} width={W} height={LH - 6} rx={8} fill={C.sheet} />
                        ))}

                        {months.map(({ month, items }, m) => {
                            const x = (m + 0.5) * monthW
                            const name = MON[Number(month.slice(5)) - 1]

                            return (
                                <React.Fragment key={month}>
                                    <Line x1={m * monthW} x2={m * monthW} y1={T + 3} y2={H - B} stroke={C.line} />
                                    <SvgText
                                        x={x}
                                        y={H - 8}
                                        fontSize={fs(13)}
                                        fill={C.muted}
                                        fontStyle="oblique"
                                        textAnchor="middle"
                                    >
                                        {month.endsWith('-01') ? `${name} ${month.slice(0, 4)}` : name}
                                    </SvgText>

                                    {CateGories.map((category, i) => {
                                        const cell = items.filter(it => it.category === category)
                                        const total = cell.reduce((sum, it) => sum + it.count, 0)
                                        if (!total) return null

                                        const y = T + i * LH + LH / 2
                                        const press = () => (total === 1 ? open(cell[0].id!) : showList(month, category))

                                        return (
                                            <React.Fragment key={category}>
                                                <Circle cx={x} cy={y} r={total === 1 ? 8 : 11} stroke="white" strokeWidth={2}
                                                    fill={cell.length === 1 ? colorOf(cell[0].type) : C.brand2} onPress={press} />
                                                {total > 1 && (
                                                    <SvgText x={x} y={y + 4} fontSize={10} fontWeight="700" fill="white" textAnchor="middle" onPress={press}>
                                                        {total > 99 ? '99+' : total}
                                                    </SvgText>
                                                )}
                                            </React.Fragment>
                                        )
                                    })}
                                </React.Fragment>
                            )
                        })}
                    </Svg>
                </ScrollView>
            </View>

            <View style={styles.TypesContainer}>
                {ShowAllTypesCateGories.map(t => (
                    <Text key={t.title} style={styles.TypesLabel}>
                        <Text style={{ color: t.color }}>● </Text>{t.title}
                    </Text>
                ))}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        backgroundColor: 'white'
    },
    TopContainer: {
        display: "flex",
        flexDirection: "row",
        gap: scale(8),
    },
    CategoryLabel: {
        fontFamily: 'Aeonik-Medium',
        fontSize: fs(15),
        color: C.muted
    },
    TypesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: scale(10),
        padding: scale(10)
    },
    TypesLabel: {
        fontSize: fs(15),
        color: C.muted,
        fontFamily: 'Aeonik-Regular'
    },
    NumberTextContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: scale(10)
    }
})

export default TimeLine