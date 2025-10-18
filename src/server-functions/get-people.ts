import { createServerFn } from '@tanstack/react-start'

export const getPeopleFromDB = createServerFn({ method: 'GET' })
  .inputValidator((dataFormat?: number) => dataFormat)
  .handler(async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000)) // simulating data fetch from DB

      // Simulating error:
      throw new Error("Something happened on the db server side.")

      const dbQueryResult = [
        { id: 1, name: 'Jack' },
        { id: 2, name: 'Ashley' },
        { id: 3, name: 'Michael' },
      ]

      return {
        data: dbQueryResult,
        error: null,
      }
    } catch (error) {
      console.log(
        'SERVERLOG:' + (error instanceof Error ? error.message : error),
      )
      return {
        data: [],
        error: {
          status: 500,
          name: 'DataServerFnError',
          //message: error instanceof Error ? error.message : "SYSTEM ERROR: Unknown database error",
          message: 'SYSTEM ERROR: Database error',
        },
      }
    }
  })
