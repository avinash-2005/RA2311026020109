const axios = require("axios")
const Log = require("../../logging_middleware/logger")
const knapsack = require("../services/knapsackService")

exports.getSchedule = async (req, res) => {
    try {
        const headers = {
            Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
        }

        await Log("backend", "info", "controller", "fetching depots")

        const depotsRes = await axios.get(
            "http://20.207.122.201/evaluation-service/depots",
            { headers }
        )

        const depots = depotsRes.data.depots

        await Log("backend", "info", "controller", "fetching vehicles")

        const vehiclesRes = await axios.get(
            "http://20.207.122.201/evaluation-service/vehicles",
            { headers }
        )

        const tasks = vehiclesRes.data.vehicles

        const results = []

        for (let depot of depots) {
            const maxImpact = knapsack(tasks, depot.MechanicHours)

            results.push({
                depotId: depot.ID,
                maxImpact
            })
        }

        await Log("backend", "info", "controller", "schedule computed")

        res.json(results)

    } catch (err) {
        await Log("backend", "error", "handler", "error in scheduler")
        res.status(500).json({ error: "something went wrong" })
    }
}