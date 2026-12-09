import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    Easing,
    LayoutChangeEvent,
    Pressable,
    StyleSheet,
    Text,
    View
} from 'react-native';
import DocumentImage from "./DocumentImage";

const SCAN_STEPS = [
    'Reading document...',
    'Identifying type (prescription, bill, report)...',
    'Finding date and doctor or hospital...',
    'Organizing into your records...',
] as const;

const STEP_DURATION_MS = 1800;
const SCAN_SWEEP_MS = 1600;
const SCAN_LINE_HEIGHT = 3;

const COLORS = {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    accent: '#0D483F',
    accentSoft: 'rgba(13, 72, 63, 0.12)',
    textPrimary: '#0D483F',
    textMuted: 'rgba(13, 72, 63, 0.5)',
} as const;

type StepStatus = 'done' | 'active' | 'pending';

interface DocumentScanningProps {
    onCancel?: () => void;
    isPdf: boolean,
    fileUri: string
    fileName: string,

}

const useStepProgress = (stepCount: number, intervalMs: number): number => {
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        if (activeStep >= stepCount - 1) return;

        const timer = setTimeout(() => setActiveStep((step) => step + 1), intervalMs);
        return () => clearTimeout(timer);
    }, [activeStep, stepCount, intervalMs]);

    return activeStep;
};


const useScanLineOffset = (containerHeight: number) => {
    const progress = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const sweep = (toValue: number) =>
            Animated.timing(progress, {
                toValue,
                duration: SCAN_SWEEP_MS,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
            });

        const loop = Animated.loop(Animated.sequence([sweep(1), sweep(0)]));
        loop.start();

        return () => loop.stop();
    }, [progress]);

    return progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0, Math.max(containerHeight - SCAN_LINE_HEIGHT, 0)],
    });
};

const Corner: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => (
    <View style={[styles.corner, cornerStyles[position]]} />
);

type Props = {
    isPdf: boolean,
    fileUri: string
    fileName: string,
};

const ScanFrame: React.FC<Props> = ({ isPdf, fileName, fileUri }) => {
    const [height, setHeight] = useState(0);
    const translateY = useScanLineOffset(height);

    const handleLayout = (event: LayoutChangeEvent) => setHeight(event.nativeEvent.layout.height);

    return (
        <View
            style={styles.frame}
            onLayout={handleLayout}
        >
            <DocumentImage
                fileUri={fileUri}
                IsPdf={isPdf}
            />
            <Animated.View style={[styles.scanLine, { transform: [{ translateY }] }]} />

            <Corner position="tl" />
            <Corner position="tr" />
            <Corner position="bl" />
            <Corner position="br" />
        </View>
    );
};

const StepRow: React.FC<{ label: string; status: StepStatus }> = ({ label, status }) => (
    <View style={styles.stepRow}>
        <View style={styles.stepIcon}>
            {status === 'active' && <ActivityIndicator size="small" color={COLORS.accent} />}
            {status === 'done' && <Text style={styles.checkmark}>✓</Text>}
            {status === 'pending' && <View style={styles.pendingDot} />}
        </View>
        <Text style={[styles.stepLabel, status === 'pending' && styles.stepLabelPending]}>
            {label}
        </Text>
    </View>
);

const getStepStatus = (index: number, activeStep: number): StepStatus => {
    if (index < activeStep) return 'done';
    if (index === activeStep) return 'active';
    return 'pending';
};


const DocumentScanning: React.FC<DocumentScanningProps> = ({ onCancel, isPdf, fileName, fileUri }) => {
    const activeStep = useStepProgress(SCAN_STEPS.length, STEP_DURATION_MS);

    return (
        <View style={styles.container}>
            <ScanFrame
                isPdf={isPdf}
                fileName={fileName}
                fileUri={fileUri}
            />

            <View style={styles.steps}>
                {SCAN_STEPS.map((label, index) => (
                    <StepRow key={label} label={label} status={getStepStatus(index, activeStep)} />
                ))}
            </View>

            <Text style={styles.privacyNote}>Your document stays private.</Text>

            {onCancel && (
                <Pressable onPress={onCancel} hitSlop={12}>
                    <Text style={styles.cancel}>Cancel</Text>
                </Pressable>
            )}
        </View>
    );
};

const CORNER_SIZE = 22;
const CORNER_BORDER = 3;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        backgroundColor: COLORS.background,
    },
    frame: {
        width: '75%',
        aspectRatio: 3 / 4,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.accentSoft,
        padding: 20,
    },
    scanLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: SCAN_LINE_HEIGHT,
        backgroundColor: COLORS.accent,
    },
    corner: {
        position: 'absolute',
        width: CORNER_SIZE,
        height: CORNER_SIZE,
        borderColor: COLORS.accent,
    },
    steps: {
        marginTop: 32,
        gap: 12,
        alignSelf: 'stretch',
        paddingHorizontal: 12,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    stepIcon: {
        width: 20,
        alignItems: 'center',
    },
    checkmark: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.accent,
    },
    pendingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.textMuted,
        opacity: 0.4,
    },
    stepLabel: {
        flex: 1,
        fontSize: 15,
        color: COLORS.textPrimary,
        fontFamily: "Aeonik-Medium"
    },
    stepLabelPending: {
        color: COLORS.textMuted,
    },
    privacyNote: {
        marginTop: 24,
        fontSize: 13,
        color: COLORS.textMuted,
        fontFamily: "Aeonik-Regular"
    },
    cancel: {
        marginTop: 16,
        fontSize: 15,
        fontWeight: '500',
        color: COLORS.accent,
    },
});

const cornerStyles = StyleSheet.create({
    tl: { top: 0, left: 0, borderTopWidth: CORNER_BORDER, borderLeftWidth: CORNER_BORDER },
    tr: { top: 0, right: 0, borderTopWidth: CORNER_BORDER, borderRightWidth: CORNER_BORDER },
    bl: { bottom: 0, left: 0, borderBottomWidth: CORNER_BORDER, borderLeftWidth: CORNER_BORDER },
    br: { bottom: 0, right: 0, borderBottomWidth: CORNER_BORDER, borderRightWidth: CORNER_BORDER },
});

export default DocumentScanning;