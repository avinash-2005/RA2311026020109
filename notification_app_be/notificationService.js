const axios = require("axios")
const Log = require("../logging_middleware/logger")

exports.getTopNotifications = async (req, res) => {
    try {
        const headers = {
            Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
        }

        await Log("backend", "info", "controller", "getting notifications")

        const response = await axios.get(
            "http://20.207.122.201/evaluation-service/notifications",
            { headers }
        )

        const notifications = response.data.notifications

        const priority = {
            Placement: 3,
            Result: 2,
            Event: 1
        }

        notifications.sort((a, b) => {
            const p1 = priority[a.Type]
            const p2 = priority[b.Type]

            if (p1 === p2) {
                return new Date(b.Timestamp) - new Date(a.Timestamp)
            }

            return p2 - p1
        })

        const top10 = notifications.slice(0, 10)

        await Log("backend", "info", "service", "notifications ready")

        res.json(top10)

    } catch (err) {
        await Log("backend", "error", "handler", "notification failed")
        res.status(500).json({ error: "something went wrong" })
    }
}