import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '62601bd653824d7aadf84a1d34ba62f4'
                    }
                    'graphql-incident': {
                        table: 'sys_graphql_schema'
                        id: '2dc4b00ecede4653b08fe378c9ee0e2c'
                    }
                    'hello-resolver': {
                        table: 'sys_graphql_resolver'
                        id: '2ca1c35985cf4fe58f8358c3288b2f2e'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'd68e8a51e95c4b8397a06e4d27e37724'
                    }
                    'restapi-hello': {
                        table: 'sys_ws_definition'
                        id: 'ce650c87c8eb4283acee409a0f1ace5f'
                    }
                    'restapi-hello-get': {
                        table: 'sys_ws_operation'
                        id: '40f53cd4182e47a9a30f77e8482d6634'
                    }
                    'restapi-hello-post': {
                        table: 'sys_ws_operation'
                        id: 'be904dabbf844983bc9aec83aedb6214'
                    }
                    'src_server_incident-resolver_ts': {
                        table: 'sys_module'
                        id: 'a6f3c34cd5414567b30ea227ea29a63b'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '17ce09cf56b6408a8a694d9b39f3548e'
                    }
                }
                composite: [
                    {
                        table: 'sys_graphql_resolver_mapping'
                        id: '5bf6eaed9f644dc19c1fce969f43bbe1'
                        key: {
                            schema: '2dc4b00ecede4653b08fe378c9ee0e2c'
                            path: 'Query:hello'
                        }
                    },
                ]
            }
        }
    }
}
