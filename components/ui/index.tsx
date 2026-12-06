import { C } from '@/constants/theme';
import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import {
    ActivityIndicator,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
    type StyleProp,
    type TextStyle,
    type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type IconName = keyof typeof Ionicons.glyphMap;

const BANNER_WARN_TEXT = '#5A3D00';
const TOP_BAR_SUB_TEXT = '#C9D8CF';
const HEADING_LINE_HEIGHT = 1.22;

/* -------------------------------------------------------------------------- */
/* Typography                                                                 */
/* -------------------------------------------------------------------------- */

type BodyTextProps = {
    children: ReactNode;
    style?: StyleProp<TextStyle>;
    lines?: number;
};

type HeadingProps = {
    children: ReactNode;
    size?: number;
    style?: StyleProp<TextStyle>;
};

export function H({ children, size = 20, style }: HeadingProps) {
    return (
        <Text style={[s.heading, { fontSize: size, lineHeight: size * HEADING_LINE_HEIGHT }, style]}>
            {children}
        </Text>
    );
}

export function Small({ children, style, lines }: BodyTextProps) {
    return (
        <Text numberOfLines={lines} style={[s.small, style]}>
            {children}
        </Text>
    );
}

export function P({ children, style, lines }: BodyTextProps) {
    return (
        <Text numberOfLines={lines} style={[s.paragraph, style]}>
            {children}
        </Text>
    );
}

/* -------------------------------------------------------------------------- */
/* Layout                                                                     */
/* -------------------------------------------------------------------------- */

type CardProps = {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
    pad?: number;
};

export function Card({ children, style, pad = 16 }: CardProps) {
    return <View style={[s.card, { padding: pad }, style]}>{children}</View>;
}

/* -------------------------------------------------------------------------- */
/* Button                                                                     */
/* -------------------------------------------------------------------------- */

type BtnKind = 'pri' | 'ghost' | 'lime' | 'danger';

const BTN_COLORS: Record<BtnKind, { bg: string; fg: string; border: string }> = {
    pri: { bg: C.brand, fg: C.onBrand, border: C.brand },
    lime: { bg: C.lime, fg: C.brand, border: C.lime },
    danger: { bg: C.hi, fg: C.onBrand, border: C.hi },
    ghost: { bg: 'transparent', fg: C.brand, border: C.brand },
};

type BtnProps = {
    label: string;
    onPress?: () => void;
    kind?: BtnKind;
    icon?: IconName;
    small?: boolean;
    disabled?: boolean;
    busy?: boolean;
    style?: StyleProp<ViewStyle>;
};

export function Btn({ label, onPress, kind = 'ghost', icon, small, disabled, busy, style }: BtnProps) {
    const { bg, fg, border } = BTN_COLORS[kind];
    const inactive = !!disabled || !!busy;

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: inactive }}
            disabled={inactive}
            onPress={onPress}
            style={({ pressed }) => [
                s.btn,
                small && s.btnSm,
                { backgroundColor: bg, borderColor: border, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 },
                style,
            ]}
        >
            {busy ? (
                <ActivityIndicator size="small" color={fg} />
            ) : icon ? (
                <Ionicons name={icon} size={small ? 16 : 18} color={fg} />
            ) : null}
            <Text style={[s.btnLabel, small && s.btnLabelSm, { color: fg }]}>{label}</Text>
        </Pressable>
    );
}

export function RefChip({ refId, onPress }: { refId: string; onPress?: () => void }) {
    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            hitSlop={6}
            style={s.ref}
            accessibilityRole={onPress ? 'link' : undefined}
            accessibilityLabel={`Open ${refId}`}
        >
            <Text style={s.refLabel}>{refId}</Text>
        </Pressable>
    );
}

export function Badge({ label, tone = 'plain' }: { label: string; tone?: 'plain' | 'warn' }) {
    const warn = tone === 'warn';
    return (
        <View style={[s.badge, warn && s.badgeWarn]}>
            <Text style={[s.badgeLabel, warn && s.badgeLabelWarn]}>{label}</Text>
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Controls                                                                   */
/* -------------------------------------------------------------------------- */

type SegmentedProps<T extends string> = {
    value: T;
    options: [T, string][];
    onChange: (value: T) => void;
};

export function Segmented<T extends string>({ value, options, onChange }: SegmentedProps<T>) {
    return (
        <View style={s.seg} accessibilityRole="tablist">
            {options.map(([optionValue, label]) => {
                const selected = optionValue === value;
                return (
                    <Pressable
                        key={optionValue}
                        onPress={() => onChange(optionValue)}
                        accessibilityRole="tab"
                        accessibilityState={{ selected }}
                        style={[s.segBtn, selected && s.segBtnSelected]}
                    >
                        <Text style={[s.segLabel, selected && s.segLabelSelected]}>{label}</Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Feedback                                                                   */
/* -------------------------------------------------------------------------- */

type BannerProps = {
    text: string;
    action?: string;
    onAction?: () => void;
    tone?: 'warn' | 'info';
};

export function Banner({ text, action, onAction, tone = 'warn' }: BannerProps) {
    const warn = tone === 'warn';
    return (
        <View style={[s.banner, !warn && s.bannerInfo]}>
            <Text style={[s.bannerText, warn && s.bannerTextWarn]}>{text}</Text>
            {action ? <Btn small kind="pri" label={action} onPress={onAction} /> : null}
        </View>
    );
}

type EmptyProps = {
    icon: IconName;
    title: string;
    body: string;
    children?: ReactNode;
};

export function Empty({ icon, title, body, children }: EmptyProps) {
    return (
        <View style={s.empty}>
            <View style={s.emptyIcon}>
                <Ionicons name={icon} size={30} color={C.brand} />
            </View>
            <H size={19} style={s.centered}>{title}</H>
            <Small style={[s.centered, s.emptyBody]}>{body}</Small>
            {children}
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

type TopBarProps = {
    title: string;
    sub?: string;
    back?: boolean;
    right?: ReactNode;
};

type SheetProps = {
    visible: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
};

/** Bottom sheet with a list of options. */
export function Sheet({ visible, onClose, title, children }: SheetProps) {
    const insets = useSafeAreaInsets();

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
            <Pressable style={s.scrim} onPress={onClose} accessibilityLabel="Close" />
            <View style={[s.sheet, { paddingBottom: insets.bottom + 16 }]}>
                <View style={s.grab} />
                <H size={19} style={s.sheetTitle}>{title}</H>
                <ScrollView style={s.sheetScroll} keyboardShouldPersistTaps="handled">
                    {children}
                </ScrollView>
            </View>
        </Modal>
    );
}

type SheetRowProps = {
    icon?: IconName;
    label: string;
    sub?: string;
    onPress: () => void;
    selected?: boolean;
};

export function SheetRow({ icon, label, sub, onPress, selected }: SheetRowProps) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            style={({ pressed }) => [s.row, pressed && s.rowPressed]}
        >
            {icon ? (
                <View style={s.rowIcon}>
                    <Ionicons name={icon} size={22} color={C.brand} />
                </View>
            ) : null}
            <View style={s.flex}>
                <Text style={s.rowLabel}>{label}</Text>
                {sub ? <Small>{sub}</Small> : null}
            </View>
            {selected ? <Ionicons name="checkmark-circle" size={22} color={C.brand} /> : null}
        </Pressable>
    );
}

export const s = StyleSheet.create({
    flex: { flex: 1 },
    centered: { textAlign: 'center' },

    // Typography
    heading: { fontFamily: 'Aeonik-Bold', color: C.ink },
    small: { fontFamily: 'Aeonik-Medium', fontSize: fs(18), color: C.muted, lineHeight: vScale(19) },
    paragraph: { fontSize: fs(15.5), color: C.ink, lineHeight: vScale(23) },

    // Card
    card: { backgroundColor: C.paper, borderRadius: scale(16), borderWidth: StyleSheet.hairlineWidth, borderColor: C.line },

    // Button
    btn: { minHeight: vScale(48), paddingHorizontal: scale(18), borderRadius: scale(999), borderWidth: 1.5, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: scale(8) },
    btnSm: { minHeight: vScale(38), paddingHorizontal: scale(14) },
    btnLabel: { fontFamily: 'Aeonik-Bold', fontSize: fs(15.5) },
    btnLabelSm: { fontSize: fs(14) },

    // Type tag
    chip: { flexDirection: 'row', alignItems: 'center', gap: scale(6), paddingHorizontal: scale(10), paddingVertical: vScale(3), borderRadius: scale(999), alignSelf: 'flex-start' },
    typeTag: { flexDirection: 'row', alignItems: 'center', gap: scale(6), paddingHorizontal: scale(10), paddingVertical: vScale(3), borderRadius: scale(999), alignSelf: 'flex-start', backgroundColor: C.soft },
    typeTagLabel: { fontSize: fs(13.5), fontWeight: '500', color: C.ink },
    typeTagLabelSm: { fontSize: fs(12.5) },
    dot: { width: scale(9), height: scale(9), borderRadius: scale(5) },

    // Ref chip
    ref: { backgroundColor: C.soft, paddingHorizontal: scale(7), paddingVertical: vScale(2), borderRadius: scale(6) },
    refLabel: { fontSize: fs(12), fontWeight: '700', color: C.ink, letterSpacing: 0.3 },

    // Badge
    badge: { borderWidth: 1, borderColor: C.line, borderRadius: scale(999), paddingHorizontal: scale(8), paddingVertical: vScale(1) },
    badgeWarn: { borderColor: C.warn, backgroundColor: C.warnBg },
    badgeLabel: { fontSize: fs(12), fontWeight: '400', color: C.muted },
    badgeLabelWarn: { fontFamily: "Aeonik-Medium", color: C.warn },

    // Segmented
    seg: { flexDirection: 'row', borderWidth: 1.5, borderColor: C.line, borderRadius: scale(999), padding: scale(3), alignSelf: 'flex-start', backgroundColor: C.paper },
    segBtn: { minHeight: vScale(36), paddingHorizontal: scale(14), borderRadius: scale(999), justifyContent: 'center' },
    segBtnSelected: { backgroundColor: C.brand },
    segLabel: { fontSize: fs(16), fontFamily: "Aeonik-Medium", color: C.ink },
    segLabelSelected: { color: C.onBrand },

    // Banner
    banner: { flexDirection: 'row', alignItems: 'center', gap: scale(12), backgroundColor: C.warnBg, borderRadius: scale(14), padding: scale(14) },
    bannerInfo: { backgroundColor: C.soft },
    bannerText: { flex: 1, color: C.ink, fontSize: fs(14.5), lineHeight: vScale(20) },
    bannerTextWarn: { color: BANNER_WARN_TEXT },

    // Empty state
    empty: { alignItems: 'center', paddingVertical: vScale(40), paddingHorizontal: scale(24), gap: vScale(10) },
    emptyIcon: { width: scale(64), height: scale(64), borderRadius: scale(20), backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center' },
    emptyBody: { maxWidth: scale(320) },

    // Top bar
    topBar: { backgroundColor: C.brand, paddingHorizontal: scale(16), paddingBottom: vScale(14) },
    topBarRow: { flexDirection: 'row', alignItems: 'center', gap: scale(10) },
    topBarTitle: { fontFamily: 'Aeonik-Medium', color: C.onBrand, fontSize: fs(26), marginTop: vScale(14) },
    topBarSub: { color: TOP_BAR_SUB_TEXT, fontSize: fs(14), marginTop: vScale(2) },
    pill: { flexDirection: 'row', alignItems: 'center', gap: scale(8), backgroundColor: C.brand2, borderRadius: scale(999), paddingLeft: scale(4), paddingRight: scale(12), paddingVertical: vScale(4), maxWidth: '78%' },
    pillName: { color: C.onBrand, fontFamily: 'Aeonik-Medium', fontSize: fs(15), flexShrink: 1 },
    avatar: { width: scale(30), height: scale(30), borderRadius: scale(15), backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' },
    avatarLetter: { fontFamily: 'Aeonik-Regular', color: C.brand, fontSize: fs(14) },
    iconBtn: { width: scale(40), height: scale(40), borderRadius: scale(20), alignItems: 'center', justifyContent: 'center' },

    // Sheet
    scrim: { flex: 1, backgroundColor: C.scrim },
    sheet: { backgroundColor: C.paper, borderTopLeftRadius: scale(24), borderTopRightRadius: scale(24), paddingHorizontal: scale(18), paddingTop: vScale(10) },
    sheetTitle: { marginBottom: vScale(8) },
    sheetScroll: { maxHeight: vScale(520) },
    grab: { alignSelf: 'center', width: scale(44), height: vScale(5), borderRadius: scale(3), backgroundColor: C.line, marginBottom: vScale(12) },
    row: { flexDirection: 'row', alignItems: 'center', gap: scale(14), paddingVertical: vScale(12), paddingHorizontal: scale(6), borderRadius: scale(12), minHeight: vScale(56) },
    rowPressed: { backgroundColor: C.soft },
    rowIcon: { width: scale(42), height: scale(42), borderRadius: scale(12), backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center' },
    rowLabel: { fontSize: fs(16), fontWeight: '600', color: C.ink },
});