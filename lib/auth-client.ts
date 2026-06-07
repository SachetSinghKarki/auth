import { createAuthClient } from "better-auth/react" // make sure to import from better-auth/react
import {twoFactorClient, adminClient} from "better-auth/client/plugins"
import {ac, roles} from './permissions'

export const authClient =  createAuthClient({
    //you can pass client configuration here
    plugins:[
        twoFactorClient({
            twoFactorPage: "/two-factor",
        }),
        adminClient({
            ac,
            roles
        })
    ]
})
