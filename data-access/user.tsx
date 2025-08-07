type user = {
    id: string;
    name: string
}
(global as any).user = {
    id: "50",
    name: "jhon doe",
} as user

export async function getuser(userid: string) {
    return global.user as user;
}
export async function updateuser(userid: string, name: string) {
    (global.user as user).name = name;
}