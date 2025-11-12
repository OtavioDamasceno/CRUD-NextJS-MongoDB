'use server'
import xss from "xss"
import User from "@/model/user"
import connectDB from "./connectDB"
import { revalidatePath } from "next/cache"

export async function getUser(){
    await connectDB()
    return await User.find({})
}

export async function addUser(name, email, cpf){
        await connectDB()
        const nomeSeguro = xss(name)
        const emailSeguro = xss(email)
        const cpfSeguro = xss(cpf)
        const newUser = new User ({name: nomeSeguro, email: emailSeguro, cpf: cpfSeguro})
        await newUser.save()
        revalidatePath('/')
}
export async function updateUser(id, name, email, cpf){
    await connectDB()
    const nameUpd = xss(name)
    const emailUpd = xss(email) 
    const cpfUpd = xss(cpf)
    await User.findByIdAndUpdate(id, {name: nameUpd, email: emailUpd, cpf: cpfUpd}, {runValidator: true})
    revalidatePath('/')
}

export async function deleteUser(id) {
    await connectDB()
    await User.findByIdAndDelete(id)
    revalidatePath('/')
}


