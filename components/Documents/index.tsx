import DocumentsSkeleton from "@/components/DocumentsSkeleton";
import { DocumentRow } from "@/types";
import { fs } from "@/utils/fs";
import { scale } from "@/utils/scale";
import { vScale } from "@/utils/vScale";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useRef } from "react";
import {
    Animated,
    FlatList,
    Image,
    NativeScrollEvent,
    NativeSyntheticEvent,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ViewToken
} from "react-native";
import Document from "./Document";

const AnimatedFlatList = Animated.createAnimatedComponent(
    FlatList
) as unknown as typeof FlatList;

type Props = {
    documents: DocumentRow[];
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
    navbarHeight: number;
    SetCurrentDate: React.Dispatch<React.SetStateAction<string>>;
    CurrentDate?: string;
    isLoadingMore: boolean;
    onEndReached?: () => void;
    selectedIds: number[];
    setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>;
};

const Documents: React.FC<Props> = ({
    documents,
    onScroll,
    navbarHeight,
    SetCurrentDate,
    isLoadingMore,
    onEndReached,
    selectedIds,
    setSelectedIds
}) => {
    const router = useRouter();
    const onViewableItemsChanged = useRef(
        ({ viewableItems }: { viewableItems: ViewToken<DocumentRow>[] }) => {
            const top = viewableItems[0];
            if (top?.item?.date) {
                SetCurrentDate(top.item.date);
            }
        }
    ).current;

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50,
    }).current;

    const renderItem = useCallback(
        ({ item }: { item: DocumentRow }) => (
            <Document
                doc={item}
                SetCurrentDate={SetCurrentDate}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
            />
        ),
        [SetCurrentDate, selectedIds]
    );

    const keyExtractor = useCallback(
        (item: DocumentRow) => String(item.Id),
        []
    );

    if (documents.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <View style={styles.emptyContent}>
                    <Image
                        source={require('../../assets/images/Document.png')}
                        style={styles.image}
                    />
                    <Text style={styles.emptyText}>No documents Found</Text>
                    <TouchableOpacity
                        style={styles.button}
                        activeOpacity={0.85}
                        onPress={() => router.push("/UploadModal")}
                    >
                        <Ionicons name="add" size={fs(20)} color="white" />
                        <Text style={styles.buttonText}>Upload Document</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <AnimatedFlatList
            data={documents}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            numColumns={3}
            onScroll={onScroll}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
                styles.listContent,
                { paddingTop: navbarHeight },
            ]}
            columnWrapperStyle={styles.columnWrapper}
            removeClippedSubviews
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={viewabilityConfig}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            ListFooterComponent={isLoadingMore ? <DocumentsSkeleton count={3} /> : null}
        />
    );
};

const styles = StyleSheet.create({
    listContent: {
        paddingHorizontal: scale(10),
        paddingBottom: vScale(20)
    },
    columnWrapper: {
        columnGap: scale(10),
        marginBottom: vScale(10),
    },
    emptyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "white"
    },
    emptyContent: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: scale(2)
    },
    emptyText: {
        fontFamily: "Aeonik-Medium",
        fontSize: fs(22),
        color: "#23423B",
    },
    image: {
        width: scale(120),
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
});

export default Documents;