import { getUser, addUser, updateUser, deleteUser } from "@/lib/userDB"

export async function createUser(name, email, cpf) {
    return await addUser(name, email, cpf)
}
export async function getUsers(){
    const userRead = await getUser()
    return userRead
}
export async function attUser(id, name, email,cpf){
     await updateUser(id, name, email, cpf)
}
export async function apagaUser(id){
        await deleteUser(id)
}