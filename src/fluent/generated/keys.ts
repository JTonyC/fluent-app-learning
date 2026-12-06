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
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '17ce09cf56b6408a8a694d9b39f3548e'
                    }
                }
            }
        }
    }
}
