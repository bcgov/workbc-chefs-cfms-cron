export function isWithinLast30Days(timestamp: number | string | Date): boolean {
    const timestampMs = new Date(timestamp).getTime()
    if (isNaN(timestampMs)) return true // default to true for timestamp issues to prevent unintended deletions

    const nowMs = Date.now()
    const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000

    return timestampMs <= nowMs && timestampMs >= nowMs - thirtyDaysInMs
}
