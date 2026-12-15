export function log(message: string, options?: { timestamp: Date }) {
    const timestamp = (options?.timestamp ? new Date(options.timestamp) : new Date()).toISOString();

    console.log(`PID: ${process.pid} | ${timestamp} | ${message}`);
}

export function logError(message: string, error?: Error | unknown, options?: { timestamp: Date }) {
    const timestamp = (options?.timestamp ? new Date(options.timestamp) : new Date()).toISOString();

    console.error(`PID: ${process.pid} | ${timestamp} | ${message}`, error);
}
