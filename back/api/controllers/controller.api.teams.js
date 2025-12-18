import * as service from "../../services/teams.service.js"

export function getTeams(req, res){
    const filtros = req.query
    service.getTeams(filtros)
        .then(teams => teams.length > 0 
            ? res.status(200).json(teams)
            : res.status(500).json({})
        )
}

export function getTeamById(req, res){
    const id = req.params.id
    service.getTeamById(id)
        .then(team => res.status(200).json(team))
}

export function nuevoTeam(req, res){
    const team = {
        name: req.body.name,
        shortName: req.body.shortName,
        logo: req.body.logo,
        stadium: req.body.stadium,
        country: req.body.country,
        founded: req.body.founded
    }
    service.guardarTeam(team)
        .then((teamNuevo) => res.status(201).json(teamNuevo))
        .catch((err) => res.status(500).json({message: "No se guardo el equipo"}))
}

export function eliminarTeam(req, res){
    const id = req.params.id
    service.eliminarTeam(id)
        .then((id) => res.status(202).json({message: `equipo eliminado correctamente id: ${id}`}))
        .catch((err) => res.status(500).json({message: "No se elimino el equipo"}))
}

export function editarTeam(req, res){
    const id = req.params.id
    service.editarTeam(id, req.body)        
        .then((teamNuevo) => res.status(202).json(teamNuevo))
        .catch((err) => res.status(500).json({message: "No se pudo actualizar el equipo"}))
}

export function reemplazarTeam(req, res){
    const id = req.params.id
    const team = {
        name: req.body.name,
        shortName: req.body.shortName,
        logo: req.body.logo,
        stadium: req.body.stadium,
        country: req.body.country,
        founded: req.body.founded,
        squad: req.body.squad || []
    }
    service.reemplazarTeam(id, team)        
        .then(() => res.status(202).json({message: "Equipo reemplazado correctamente"}))
        .catch((err) => res.status(500).json({message: "No se pudo reemplazar el equipo"}))
}
