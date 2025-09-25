import { StyleSheet } from "react-native"
import { colors } from "./src/styles/colors"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollView: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop:80,
        paddingBottom: 80
    },
    header: {
        margin: 32,
    },
    title: {
        fontSize:32,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 8,
    },
    subtitle: {
        color: colors.textSecondary,
        fontSize: 16
    },
    card: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 24,
        marginTop: 24,
        marginBottom: 24
    },
    label: {
        color: colors.textSecondary,
        marginBottom: 8,
        fontSize: 14,
    },
    currencyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
        marginBottom: 16,
        alignItems: 'center',
        justifyContent: 'center'
    },
    swapButton : {
        backgroundColor: colors.inputBackground,
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderRadius: 12,
        marginBottom: 24
    },
    swapButtonText: {
        color: '#ffff',
        textAlign: 'center',
        fontSize: 16,
        fontWeight:'600'
    },
      convertButton : {
        backgroundColor: colors.primary,
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderRadius: 12,
        marginBottom: 24
    },
    convertButtonDisabled: {
        backgroundColor: colors.disabled,
    }
})