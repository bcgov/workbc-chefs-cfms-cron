import { QueryResult } from "pg"

const express = require("express")
const cookieParser = require("cookie-parser")
const helmet = require("helmet")
const cors = require("cors")
const cron = require("node-cron")
const db = require("./config/db.config")
import { getSubmission } from "./services/chefs.service"

const originURL = process.env.ORIGIN_URL || process.env.OPENSHIFT_NODEJS_ORIGIN_URL || "https://localhost:8000"

const corsOptions = {
    origin: originURL,
    credentials: true,
    optionsSuccessStatus: 200
}

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cors(corsOptions))
app.use(cookieParser())
app.use(helmet())
console.log(`===== SERVER RUNNING ON PORT ${originURL} =====`)

cron.schedule("*/2 * * * *", async () => {
    console.log("===== START CEP DRAFT CLEANUP CRON JOB =====")
    let numDraftsDeleted: number = 0
    try {
        await db
            .query(
                `
            SELECT a.id, a.form_submission_id, a.form_type
            FROM  applications a
            WHERE a.status = 'Draft'
            `,
                []
            )
            .then(async (applications: QueryResult) => {
                // eslint-disable-next-line no-restricted-syntax
                for (const application of applications.rows) {
                    // Check the last updated date of the application //
                    if (application.form_submission_id && application.form_type) {
                        const response = await getSubmission(application.form_submission_id, application.form_type)
                        const lastUpdatedDate = response?.submission?.updatedAt ?? response?.submission?.createdAt
                        console.log(
                            "SUBMISSION ID: ",
                            application.form_submission_id,
                            " ; FORM TYPE: ",
                            application.form_type,
                            " ; LAST UPDATED DATE: ",
                            lastUpdatedDate
                        )
                    }
                }
            })
            .then(() => {
                console.log(`===== END DRAFT CLEANUP. # OF DRAFTS DELETED: ${numDraftsDeleted}  =====`)
            })
    } catch (e: any) {
        console.log(e.message)
    }
})
