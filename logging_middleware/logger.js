const axios = require("axios")
let token = null

async function getToken() {
    if (token) return token

    const res = await axios.post("http://20.207.122.201/evaluation-service/auth", {
        email: process.env.EMAIL,
        name: process.env.NAME,
        rollNo: process.env.ROLL_NO,
        accessCode: process.env.ACCESS_CODE,
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET
    })

    token = res.data.access_token
    return token
}

async function Log(stack, level, pkg, message) {
    try {
        const accessToken = await getToken()

        await axios.post(
            "http://20.207.122.201/evaluation-service/logs",
            {
                stack: stack,
                level: level,
                package: pkg,
                message: message
            },
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        )
    } catch (err) { }
}

module.exports = Log