import { MongoClient, ObjectId } from "mongodb"
import bcrypt from 'bcrypt'
import { createToken } from "./token.service.js"

const client = new MongoClient("mongodb+srv://admin:admin123@goaldemy.jaqeums.mongodb.net")
const db = client.db("data")

export async function createUser(usuario) {
    await client.connect()

    const existe = await db.collection("usuarios").findOne({ email: usuario.email })
    if (existe) throw new Error("El usuario ya existe")

    const nuevoUsuario = { 
        ...usuario, 
        password: undefined, 
        passwordConfirm: undefined,
        createdAt: new Date()
    }
    nuevoUsuario.password = await bcrypt.hash(usuario.password, 10)
    await db.collection("usuarios").insertOne(nuevoUsuario)

    return { ...nuevoUsuario, password: undefined }
}

export async function login(usuario) {
    await client.connect()

    const existe = await db.collection("usuarios").findOne({ email: usuario.email })
    if (!existe) throw new Error("Credenciales inválidas")

    const esValido = await bcrypt.compare(usuario.password, existe.password)

    if (!esValido) throw new Error("Credenciales inválidas")

    const token = await createToken(existe)

    return { ...existe, password: undefined, passwordConfirm: undefined, token }
}

export async function getUserById(id) {
    await client.connect()
    const usuario = await db.collection("usuarios").findOne({ _id: new ObjectId(id) })
    if (!usuario) throw new Error("Usuario no encontrado")
    return { ...usuario, password: undefined }
}

export async function updateUser(id, datosActualizados) {
    await client.connect()
    
    // No permitir actualizar el password desde aquí
    const { password, passwordConfirm, ...datosPermitidos } = datosActualizados
    
    await db.collection("usuarios").updateOne(
        { _id: new ObjectId(id) },
        { $set: { ...datosPermitidos, updatedAt: new Date() } }
    )
    
    const usuarioActualizado = await db.collection("usuarios").findOne({ _id: new ObjectId(id) })
    return { ...usuarioActualizado, password: undefined }
}

export async function getAllUsers() {
    await client.connect()
    const usuarios = await db.collection("usuarios").find({}).toArray()
    return usuarios.map(u => ({ 
        _id: u._id, 
        email: u.email, 
        username: u.username, 
        bio: u.bio, 
        foto: u.foto,
        createdAt: u.createdAt 
    }))
}
