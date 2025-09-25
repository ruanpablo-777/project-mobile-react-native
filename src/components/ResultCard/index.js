import { View, Text} from "react-native";
import { styles } from "./style";


export function ResultCard({result, exchangeRate, fromCurrency, toCurrency, currencies}) {

    if(!result || !exchangeRate) return null

    const toSymbol = currencies.find(currency => currency.code === toCurrency).symbol

    return(
        <View style={styles.container}>
            <Text style={styles.label}>
                Resultado: {result}
            </Text>
            <Text style={styles.amount}>
                {toSymbol} {result}
            </Text>
            <Text style={styles.rate}>
                Taxa de Câmbio 1: {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
            </Text>
        </View>
    )
}