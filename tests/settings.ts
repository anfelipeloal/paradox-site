// Databases of the local Docker container in compose.yaml. They are fixed here, and never read from
// DATABASE_URL, because tests erase data: they must not be able to reach a real database.
const server = "mysql://paradox:paradox@127.0.0.1:3316";

export const storeTestDatabaseUrl = `${server}/paradox_test`;
export const browserTestDatabaseUrl = `${server}/paradox_browser_test`;

/** Only valid for the copy of the store that the browser tests start. */
export const scheduledTasksTestSecret = "only-for-tests";
