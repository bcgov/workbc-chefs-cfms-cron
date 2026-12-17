import chefsApi from "../config/chefs.config"

export const getSubmission = async (submissionID: string, formType: string) => {
    try {
        const url = `submissions/${submissionID}`
        const formID = getFormId(formType)
        const formPass = getFormPass(formType)
        const config = {
            auth: {
                username: formID,
                password: formPass
            },
            headers: {
                "Content-Type": "application/json"
            }
        }
        const formSubmissionResponse = await chefsApi.get(url, config)
        return formSubmissionResponse.data
    } catch (e: any) {
        console.log(e)
        throw new Error(e.response?.status)
    }
}

const getFormId = (formType: string) => {
    if (formType === "PBLMT") {
        return process.env.PBLMT_FORM_ID as string
    }
    if (formType === "LMP") {
        return process.env.LMP_FORM_ID as string
    }
    if (formType === "JCP") {
        return process.env.JCP_FORM_ID as string
    }
    if (formType === "RI") {
        return process.env.RI_FORM_ID as string
    }
    return ""
}

const getFormPass = (formType: string) => {
    if (formType === "PBLMT") {
        return process.env.PBLMT_FORM_PASS as string
    }
    if (formType === "LMP") {
        return process.env.LMP_FORM_PASS as string
    }
    if (formType === "JCP") {
        return process.env.JCP_FORM_PASS as string
    }
    if (formType === "RI") {
        return process.env.RI_FORM_PASS as string
    }
    return ""
}
