'use client'
import { useState, useEffect } from "react"
import { createUser, getUsers, attUser, apagaUser } from "@/gerenciator/userGerenciator"

export default function FormUser () {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [cpf, setCpf] = useState('')
  const [users, setUsers] = useState([])

  // create
  const enviar = async () => {
    await createUser(name, email, cpf)
    setName('')
    setEmail('')
    setCpf('')
    buscarUsuarios()
  }

  // read
  const buscarUsuarios = async () => {
    const lista = await getUsers()
    setUsers(lista)
  }

  useEffect(() => {
    buscarUsuarios()
  }, [])

  // update 
  const [editandoId, setEditandoId] = useState(null)
  const [editName, setEditName] = useState("")
  const [editEmail, setEditEmail] = useState("")
  const [editCpf, setEditCpf] = useState("")

  const handleConfirmEditar = async (id) => {
    await attUser(id, editName, editEmail, editCpf)
    setEditandoId(null)
    setEditName("")
    setEditEmail("")
    setEditCpf("")
    buscarUsuarios()
  }

  // delete
  const deletarUsuario = async (id) => {
    await apagaUser(id)
    buscarUsuarios()
  }

  return (
    <div>
      <div className="inputs">
        <input type="text" placeholder="Insira o nome" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder="Insira o email"value={email} onChange={(e) => setEmail(e.target.value)}/>
        <input type="text" placeholder="Insira o cpf" value={cpf} onChange={(e) => setCpf(e.target.value)}/>
        <button onClick={enviar}>Enviar</button>
      </div>
      <ul className="user-list">
        {users.map((user) => (
          <li key={user._id}>
            {editandoId === user._id ? (
              <> <input type="text" size="10" value={editName} onChange={(e) => setEditName(e.target.value)}/>
                <input type="text" size="15"value={editEmail} onChange={(e) => setEditEmail(e.target.value)}/>
                <input type="text" size="12" value={editCpf} onChange={(e) => setEditCpf(e.target.value)}/>
                <button style={{ marginLeft: 8 }} onClick={() => handleConfirmEditar(user._id)}> &nbsp;&#10004; </button>
                <button style={{ marginLeft: 6 }} onClick={() => {setEditandoId(null)
            setEditName("")
            setEditEmail("") 
            setEditCpf("") }}> Cancelar </button>
              </>
            ) : (
              <>
                {user.name} - {user.email} - {user.cpf}
                <span
                  className="editar"
                  style={{ cursor: "pointer", marginLeft: 8 }}
                  onClick={() => {
                    setEditandoId(user._id)
                    setEditName(user.name ?? "")
                    setEditEmail(user.email ?? "")
                    setEditCpf(user.cpf ?? "")
                  }}
                >
                &nbsp;&#9998;
                </span>
              </>
            )}

            <button
              style={{ marginLeft: 10, background: "#e74c3c", color: "#fff", border: "none", borderRadius: "4px", padding: "6px 12px", cursor: "pointer" }}
              onClick={() => deletarUsuario(user._id)}> Deletar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
