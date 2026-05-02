require("dotenv").config()

const app = require("./vehicle_maintenance_scheduler/app")

app.listen(3000, () => {
    console.log("server running at port 3000")
})


