'use server'

import { revalidatePath } from "next/cache";
import { updateuser } from "../data-access/user";
import user from "./page";
export async function updatenameaction(prevstate: {
    userid: string
}, formdata: FormData) {
    const userid = prevstate.userid
    const newname = formdata.get('name') as string
    await updateuser(userid, newname);
    revalidatePath(`/users/${user.id}`);
    return {
        userid: userid,
        message:'success'
    }
}

