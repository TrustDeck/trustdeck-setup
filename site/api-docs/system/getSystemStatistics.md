---
summary: Get system statistics
permissions: [global system:statistics]
responses:
  200: The statistics.
  500: Collecting the statistics failed.
---
Returns the application version and build commit, the size of the database and
of each table with its record count, the state of the connection pool and the
memory use of the JVM.

By default the record counts are estimates from PostgreSQL
(`recordCountExact: false`). With `exact=true` every table is counted
completely, which can take long for large tables. The pseudonym table is always
counted exactly from the pseudonym counters, without a scan.
