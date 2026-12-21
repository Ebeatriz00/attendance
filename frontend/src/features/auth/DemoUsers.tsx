const demoUsers = [
  { email: 'user@demo.com', role: 'Colaborador (marca asistencia)' },
  { email: 'approver@demo.com', role: 'Supervisor (tablero y revisiones)' },
  { email: 'admin@demo.com', role: 'Administrador' },
]

export function DemoUsers() {
  return (
    <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
      <p className="mb-1 font-medium">Usuarios de prueba (contraseña Demo123!)</p>
      <ul>
        {demoUsers.map((user) => (
          <li key={user.email}>
            {user.email} · {user.role}
          </li>
        ))}
      </ul>
    </div>
  )
}
