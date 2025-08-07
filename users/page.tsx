
import Image from "next/image";
import { getuser, updateuser } from "../data-access/user";
import Form from './Form'


export default async function users({ params }: {
    params: {
        userid: string
    }
}) {

    const user = await getuser(params.userid)
    return (
        <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
            <h1>User {user.name}</h1>
           <Form userid={user.id}/>
        </div >
    );
}
