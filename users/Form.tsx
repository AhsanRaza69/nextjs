'use client'
import { useRef } from "react";
import { updatenameaction } from "./action";
import { useFormState, useFormStatus } from "react-dom";

export default function Form({ userid }: { userid: string }
) {
    const formRef = useRef<HTMLFormElement>(null)
    const [state, action] = useFormState(updatenameaction,
        {
            userid,
            name: '',
            message: ''
        })
         if(state.message ==='success'){
            formRef.current?.reset()
        }  
    return (
        <form ref={formRef} action={action}>
            <input type="text" name="name" />
            <Submitbutton />
        </form>
    );
}
export function Submitbutton() {
    const status = useFormStatus()
    return <button className="button"> {status.pending ? 'saving..' : 'save'}</button>
}