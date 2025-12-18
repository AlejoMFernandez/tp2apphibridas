import { call } from "./api.service.js"

export function authLogin(credenciales){
    return call({uri: 'api/usuarios/login', method: 'POST', body: credenciales})
}

export function authRegister(credenciales){
    return call({uri: 'api/usuarios', method: 'POST', body: credenciales})
}

export function getProfile(){
    return call({uri: 'api/usuarios/perfil', method: 'GET'})
}

export function updateProfile(datos){
    return call({uri: 'api/usuarios/perfil', method: 'PATCH', body: datos})
}

export function getAllUsers(){
    return call({uri: 'api/usuarios', method: 'GET'})
}

export function getUserById(id){
    return call({uri: `api/usuarios/${id}`, method: 'GET'})
}
