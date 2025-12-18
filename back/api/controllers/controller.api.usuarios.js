import * as service from '../../services/usuarios.service.js'

export function createUser(req, res) {
    service.createUser(req.body)
        .then((usuario) => res.status(201).json(usuario))
        .catch((err) => res.status(400).json({ message: err.message || "No se pudo crear el usuario" }))
}

export function login(req, res) {
    service.login(req.body)
        .then((usuario) => res.status(200).json(usuario))
        .catch((err) => res.status(400).json({ message: err.message || "No se pudo iniciar sesión" }))
}

export function getProfile(req, res) {
    const usuarioId = req.usuario._id
    service.getUserById(usuarioId)
        .then((usuario) => res.status(200).json(usuario))
        .catch((err) => res.status(404).json({ message: err.message || "Usuario no encontrado" }))
}

export function updateProfile(req, res) {
    const usuarioId = req.usuario._id
    service.updateUser(usuarioId, req.body)
        .then((usuario) => res.status(200).json(usuario))
        .catch((err) => res.status(400).json({ message: err.message || "No se pudo actualizar el perfil" }))
}

export function getAllUsers(req, res) {
    service.getAllUsers()
        .then((usuarios) => res.status(200).json(usuarios))
        .catch((err) => res.status(500).json({ message: err.message || "Error al obtener usuarios" }))
}

export function getUserById(req, res) {
    const { id } = req.params
    service.getUserById(id)
        .then((usuario) => res.status(200).json(usuario))
        .catch((err) => res.status(404).json({ message: err.message || "Usuario no encontrado" }))
}
