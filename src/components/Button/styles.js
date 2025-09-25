import { StyleSheet } from "react-native"
import { colors } from "../../styles/colors"


export const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.background,
        paddingVertical: 8,
        paddingHorizontal: 8,
        margin: 4,
        borderRadius: 8
    },
    buttonText: {
        color: colors.text,
        fontWeight: '500'
    },
    buttonPrimary: {
        backgroundColor:colors.primary
    },
    buttonSecondary: {
        backgroundColor: colors.secondary
    }
})