const API_KEY = "95d01b8793da92b7b6feda82"
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest`
export async function exchangeRateApi(fromCurrency) {
    try {

        const response = await fetch(`${BASE_URL}/${fromCurrency}`)
        const data =  await response.json()
        return data
    } catch(err)  {
        console.log(err)
    }
}

