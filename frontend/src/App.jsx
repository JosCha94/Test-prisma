import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:3001/api/usuarios'

const emptyForm = {
  nombres: '',
  apellidos: '',
  dni: '',
  correo: '',
}

function App() {
  const [form, setForm] = useState(emptyForm)
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState(null)

  const fetchUsuarios = async () => {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('No se pudo obtener la lista de usuarios')
      }
      const data = await response.json()
      setUsuarios(data)
      setError('')
    } catch (err) {
      setError(err.message || 'Error al conectar con el servidor')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsuarios()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleEdit = (usuario) => {
    setForm({
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      dni: usuario.dni,
      correo: usuario.correo,
    })
    setEditingId(usuario.id)
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const isEditing = Boolean(editingId)
      const url = isEditing ? `${API_URL}/${editingId}` : API_URL
      const method = isEditing ? 'PUT' : 'POST'


      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          dni: Number(form.dni),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error ||
            (isEditing
              ? 'No se pudo actualizar el usuario'
              : 'No se pudo registrar el usuario')
        )
      }

      setForm(emptyForm)
      setEditingId(null)
      setSuccess(
        isEditing
          ? 'Usuario actualizado correctamente'
          : 'Usuario registrado correctamente'
      )
      await fetchUsuarios()
    } catch (err) {
      setError(err.message || 'Error al registrar el usuario')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Prisma + MySQL
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Gestión de usuarios
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Registra un usuario y consulta en tiempo real los registros de la
            tabla <span className="font-medium text-slate-800">usuarios</span>.
          </p>
        </header>

        {error ? (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        {success ? (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </div>
        ) : null}

        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          <section className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Nuevo usuario
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Completa los campos y envía el formulario.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="nombres"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Nombres
                </label>
                <input
                  id="nombres"
                  name="nombres"
                  type="text"
                  required
                  value={form.nombres}
                  onChange={handleChange}
                  placeholder="Ana María"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label
                  htmlFor="apellidos"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Apellidos
                </label>
                <input
                  id="apellidos"
                  name="apellidos"
                  type="text"
                  required
                  value={form.apellidos}
                  onChange={handleChange}
                  placeholder="García López"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label
                  htmlFor="dni"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  DNI
                </label>
                <input
                  id="dni"
                  name="dni"
                  type="number"
                  required
                  value={form.dni}
                  onChange={handleChange}
                  placeholder="12345678"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label
                  htmlFor="correo"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Correo
                </label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  required
                  value={form.correo}
                  onChange={handleChange}
                  placeholder="ana@correo.com"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-indigo-300"
              >
                {saving
                  ? 'Guardando...'
                  : editingId
                    ? 'Actualizar usuario'
                    : 'Registrar usuario'}
              </button>
            </form>
          </section>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Lista de usuarios
                </h2>
                <p className="text-sm text-slate-500">
                  {usuarios.length} registro{usuarios.length === 1 ? '' : 's'}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 font-semibold text-slate-600">ID</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">
                      Nombres
                    </th>
                    <th className="px-6 py-3 font-semibold text-slate-600">
                      Apellidos
                    </th>
                    <th className="px-6 py-3 font-semibold text-slate-600">DNI</th>
                    <th className="px-6 py-3 font-semibold text-slate-600">
                      Correo
                    </th>
                    <th className="px-6 py-3 font-semibold text-slate-600">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-10 text-center text-slate-500"
                      >
                        Cargando usuarios...
                      </td>
                    </tr>
                  ) : usuarios.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-10 text-center text-slate-500"
                      >
                        No hay usuarios registrados todavía.
                      </td>
                    </tr>
                  ) : (
                    usuarios.map((usuario) => (
                      <tr
                        key={usuario.id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-6 py-3 font-medium text-slate-900">
                          {usuario.id}
                        </td>
                        <td className="px-6 py-3">{usuario.nombres}</td>
                        <td className="px-6 py-3">{usuario.apellidos}</td>
                        <td className="px-6 py-3 font-mono text-xs">
                          {usuario.dni}
                        </td>
                        <td className="px-6 py-3 text-indigo-700">
                          {usuario.correo}
                        </td>
                        <td className="px-6 py-3">
                          <button
                            type="button"
                            onClick={() => handleEdit(usuario)}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm transition hover:bg-indigo-50"
                          >
                            Editar
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default App
