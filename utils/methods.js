export async function methodGet(url, endpoint = "") {
    try {
        const request = await fetch(`${url}${endpoint}`)
        if (!request.ok)
            throw new Error(`Error al obtener datos de la API (${request.status})`)
        const data = await request.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}