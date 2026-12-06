import { C } from "@/constants/theme";
import { scale } from "@/utils/scale";
import { vScale } from "@/utils/vScale";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from "react-native";

type BtnKind = 'pri' | 'ghost' | 'lime' | 'danger';


const Button = ({ label, onPress, kind = 'ghost', icon, small, disabled, busy, style }: { label: string; onPress?: () => void; kind?: BtnKind; icon?: keyof typeof Ionicons.glyphMap; small?: boolean; disabled?: boolean; busy?: boolean; style?: StyleProp<ViewStyle> }) => {
    const bg = kind === 'pri' ? C.brand : kind === 'lime' ? C.lime : kind === 'danger' ? C.hi : 'transparent';
    const fg = kind === 'pri' || kind === 'danger' ? C.onBrand : C.brand;
    return (
        <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!disabled || !!busy }} disabled={disabled || busy} onPress={onPress}
            style={({ pressed }) => [styles.Button, small && styles.btnSm, { backgroundColor: bg, borderColor: kind === 'ghost' ? C.brand : bg, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 }, style]}>
            {busy ? <ActivityIndicator size="small" color={fg} /> : icon ? <Ionicons name={icon} size={small ? 16 : 18} color={fg} /> : null}
            <Text style={{ color: fg, fontFamily: 'Aeonik-Medium', fontSize: small ? 14 : 15.5 }}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    Button: {
        minHeight: vScale(48),
        paddingHorizontal: scale(18),
        borderRadius: scale(999),
        borderWidth: 1.5,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8
    },
    btnSm: {
        minHeight: vScale(38),
        paddingHorizontal: scale(14)
    },
})

export default Button;