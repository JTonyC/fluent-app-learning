import { GraphQLApi } from '@servicenow/sdk/core'
import { resolveHello } from '../server/incident-resolver'

GraphQLApi({
    $id: Now.ID['graphql-incident'],
    name: 'Incident GraphQL',
    namespace: 'incidentApi',

    schema: `
        type Query {
            hello: String
        }
    `,

    resolvers: [
        {
            $id: Now.ID['hello-resolver'],
            name: 'helloResolver',
            paths: ['Query:hello'],
            script: resolveHello,
        },
    ],
})