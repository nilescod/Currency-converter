import { useState, useEffect } from "react"

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then(res => res.json())
        .then((res) => setData(res[currency])) // agar yaha res ko regular variable mai hold kiya to problem ho jayegi ki UI mai kabhi update nhi hoga
    }, [currency])

    return data
}

export default useCurrencyInfo