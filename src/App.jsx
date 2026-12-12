import { useState } from 'react'
import {
  Building2, Users, Mail, Phone, Send, CheckCircle2, AlertCircle, Loader2,
  ShieldCheck, Hash, FileText, Clock, Shield, Upload, ArrowRight, Lock,
  BarChart3, Workflow, Palette, Layers,
} from 'lucide-react'
import './App.css'

const API_BASE = import.meta.env.VITE_API_URL || 'https://web-production-95ed.up.railway.app'

function validarNIT(nit) {
  return /^\d{7,10}$/.test(nit.replace(/[\s.\-]/g, ''))
}

// Rangos orientados al mercado objetivo (empresas grandes). El backend acepta texto ≤ 20.
const RANGOS_EMPLEADOS = ['Menos de 500', '500 - 2.000', '2.001 - 8.000', '8.001 - 20.000', 'Más de 20.000']

const COMO_CONOCIO = [
  { value: 'referido', label: 'Referencia de un tercero' },
  { value: 'google', label: 'Búsqueda en internet' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'evento', label: 'Evento o conferencia' },
  { value: 'otro', label: 'Otro' },
]

const MODULOS = [
  { icon: Shield, tono: 'indigo', titulo: 'Portal de administración', desc: 'Configure su empresa, usuarios, permisos, bots y reportes.' },
  { icon: FileText, tono: 'emerald', titulo: 'Portal de validación y radicación', desc: 'Revise, valide y radique incapacidades con trazabilidad completa.' },
  { icon: Upload, tono: 'amber', titulo: 'RopoGemini', desc: 'Recepción digital de incapacidades para cada colaborador, desde el celular.' },
  { icon: Palette, tono: 'pink', titulo: 'Marca propia por empresa', desc: 'Cada portal con su paleta, logo y enlace exclusivo.' },
]

const FLUJO = [
  { icon: Upload, titulo: 'Radicación', desc: 'El colaborador adjunta su certificado.' },
  { icon: ShieldCheck, titulo: 'Validación', desc: 'El equipo verifica documentos soporte.' },
  { icon: Workflow, titulo: 'Gestión', desc: 'Prórrogas, transcripción y recobro.' },
  { icon: BarChart3, titulo: 'Reportes', desc: 'Tablero de control y novedades de nómina.' },
]

const PILARES = [
  { icon: Layers, valor: '8.000+', etiqueta: 'colaboradores por empresa' },
  { icon: Lock, valor: 'Ley 1581', etiqueta: 'protección de datos de salud' },
  { icon: Clock, valor: '3 horas', etiqueta: 'de demostración completa' },
]

function Campo({ label, error, icon: Icono, children, ancho }) {
  return (
    <div className={`campo ${ancho ? 'campo--ancho' : ''}`}>
      <label className="campo__label">{label}</label>
      <div className={`campo__control ${Icono ? 'campo__control--icono' : ''} ${error ? 'campo__control--error' : ''}`}>
        {Icono && <Icono size={14} className="campo__icono" aria-hidden />}
        {children}
      </div>
      {error && <p className="campo__error"><AlertCircle size={11} /> {error}</p>}
    </div>
  )
}

function PantallaExito({ nombre }) {
  return (
    <div className="exito">
      <div className="exito__icono"><CheckCircle2 size={38} /></div>
      <h2>Solicitud recibida</h2>
      <p>Estimado(a) <strong>{nombre}</strong>, estamos preparando su acceso de demostración.</p>
      <div className="exito__estado">
        <Loader2 size={15} className="girar" /> Redirigiendo al registro de su empresa…
      </div>
    </div>
  )
}

export default function App() {
  const [form, setForm] = useState({
    empresa_nombre: '', nit: '', contacto_nombre: '', contacto_email: '',
    contacto_telefono: '', cantidad_empleados: '', como_conocio: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [errorGlobal, setErrorGlobal] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validar = () => {
    const errs = {}
    if (!form.empresa_nombre.trim()) errs.empresa_nombre = 'Campo obligatorio'
    if (!form.nit.trim()) errs.nit = 'Campo obligatorio'
    else if (!validarNIT(form.nit)) errs.nit = 'Formato no válido. Ejemplo: 900123456'
    if (!form.contacto_nombre.trim()) errs.contacto_nombre = 'Campo obligatorio'
    if (!form.contacto_email.trim()) errs.contacto_email = 'Campo obligatorio'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contacto_email.trim())) errs.contacto_email = 'Correo electrónico no válido'
    if (!form.cantidad_empleados) errs.cantidad_empleados = 'Seleccione una opción'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorGlobal('')
    if (!validar()) return
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/demo/solicitar-auto`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          empresa_nombre: form.empresa_nombre.trim(),
          nit: form.nit.trim(),
          contacto_nombre: form.contacto_nombre.trim(),
          contacto_email: form.contacto_email.trim(),
          contacto_telefono: form.contacto_telefono.trim() || undefined,
          como_conocio: form.como_conocio || undefined,
          cantidad_empleados: form.cantidad_empleados,
          mensaje: form.cantidad_empleados,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.detail || 'No fue posible procesar la solicitud en este momento.')
      if (!data.ok) {
        if (data.ya_existe) {
          setErrorGlobal('Ya existe una solicitud de demostración para este correo. Por favor, revise su bandeja de entrada.')
          return
        }
        throw new Error(data.mensaje || 'No fue posible procesar la solicitud.')
      }
      setEnviado(true)
      setTimeout(() => { window.location.href = data.link_registro }, 1500)
    } catch (err) {
      setErrorGlobal(err.message || 'No fue posible enviar la solicitud. Inténtelo nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pagina">
      <div className="fondo" aria-hidden>
        <span className="orbe orbe--1" /><span className="orbe orbe--2" /><span className="orbe orbe--3" />
        <span className="rejilla" />
      </div>

      <header className="encabezado">
        <div className="marca">
          <div className="marca__logo"><ShieldCheck size={18} /></div>
          <span className="marca__nombre">Neurobaeza</span>
          <span className="insignia">Demostración empresarial</span>
        </div>
        <a href="#solicitud" className="encabezado__cta">Solicitar acceso <ArrowRight size={14} /></a>
      </header>

      <main className="contenido">
        <section className="hero">
          <div className="pildora aparecer" style={{ '--d': '0ms' }}>
            <span className="pulso" /> Acceso completo durante 3 horas
          </div>
          <h1 className="aparecer" style={{ '--d': '80ms' }}>
            Gestión de incapacidades <span className="degradado">a escala empresarial</span>
          </h1>
          <p className="hero__texto aparecer" style={{ '--d': '160ms' }}>
            Recorra el flujo completo, desde la radicación por parte del colaborador hasta la
            validación, el recobro y el reporte de novedades de nómina. Una plataforma diseñada
            para organizaciones con miles de colaboradores.
          </p>

          <div className="pilares aparecer" style={{ '--d': '240ms' }}>
            {PILARES.map(p => (
              <div key={p.etiqueta} className="pilar">
                <p.icon size={16} />
                <div><strong>{p.valor}</strong><span>{p.etiqueta}</span></div>
              </div>
            ))}
          </div>

          <ol className="flujo aparecer" style={{ '--d': '320ms' }}>
            {FLUJO.map((f, i) => (
              <li key={f.titulo} className="flujo__paso" style={{ '--i': i }}>
                <div className="flujo__icono"><f.icon size={16} /></div>
                <strong>{f.titulo}</strong>
                <span>{f.desc}</span>
              </li>
            ))}
          </ol>

          <div className="modulos">
            {MODULOS.map((m, i) => (
              <article key={m.titulo} className={`modulo modulo--${m.tono} aparecer`} style={{ '--d': `${400 + i * 70}ms` }}>
                <div className="modulo__icono"><m.icon size={17} /></div>
                <div>
                  <h3>{m.titulo}</h3>
                  <p>{m.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="nota">
            Los datos de la demostración se eliminan automáticamente al finalizar el periodo.
            Si su empresa decide contratar, la configuración se conserva sin necesidad de un nuevo registro.
          </p>
        </section>

        <section id="solicitud" className="tarjeta aparecer" style={{ '--d': '200ms' }}>
          {enviado ? (
            <PantallaExito nombre={form.contacto_nombre} />
          ) : (
            <>
              <h2>Solicitar demostración</h2>
              <p className="tarjeta__sub">Sin costo ni compromiso · Acceso inmediato tras el registro</p>

              <form onSubmit={handleSubmit} noValidate className="formulario">
                <Campo label="Razón social *" error={errors.empresa_nombre} icon={Building2} ancho>
                  <input value={form.empresa_nombre} onChange={e => set('empresa_nombre', e.target.value)} placeholder="Empresa XYZ S.A.S." autoComplete="organization" />
                </Campo>

                <Campo label="NIT *" error={errors.nit} icon={Hash}>
                  <input value={form.nit} onChange={e => set('nit', e.target.value)} placeholder="900123456" inputMode="numeric" />
                  {form.nit && !errors.nit && validarNIT(form.nit) && <CheckCircle2 size={14} className="campo__ok" />}
                </Campo>

                <Campo label="Colaboradores *" error={errors.cantidad_empleados} icon={Users}>
                  <select value={form.cantidad_empleados} onChange={e => set('cantidad_empleados', e.target.value)}>
                    <option value="">Seleccione…</option>
                    {RANGOS_EMPLEADOS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </Campo>

                <Campo label="Nombre completo del contacto *" error={errors.contacto_nombre} ancho>
                  <input value={form.contacto_nombre} onChange={e => set('contacto_nombre', e.target.value)} placeholder="Nombre y apellidos" autoComplete="name" />
                </Campo>

                <Campo label="Correo corporativo *" error={errors.contacto_email} icon={Mail}>
                  <input type="email" value={form.contacto_email} onChange={e => set('contacto_email', e.target.value)} placeholder="nombre@empresa.com" autoComplete="email" />
                </Campo>

                <Campo label="Teléfono" icon={Phone}>
                  <input value={form.contacto_telefono} onChange={e => set('contacto_telefono', e.target.value)} placeholder="+57 300 000 0000" autoComplete="tel" inputMode="tel" />
                </Campo>

                <Campo label="¿Cómo conoció Neurobaeza?" ancho>
                  <select value={form.como_conocio} onChange={e => set('como_conocio', e.target.value)}>
                    <option value="">Opcional</option>
                    {COMO_CONOCIO.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </Campo>

                {errorGlobal && (
                  <div className="alerta" role="alert"><AlertCircle size={14} /> {errorGlobal}</div>
                )}

                <button type="submit" disabled={loading} className="boton">
                  {loading
                    ? <><Loader2 size={16} className="girar" /> Enviando solicitud…</>
                    : <><Send size={16} /> Solicitar demostración</>}
                </button>

                <p className="legal">
                  <Lock size={11} /> Sus datos se tratan conforme a la Ley 1581 de 2012 y se eliminan al vencer la demostración.
                </p>
              </form>
            </>
          )}
        </section>
      </main>

      <footer className="pie">
        Neurobaeza © {new Date().getFullYear()} · Gestión de incapacidades médicas · Colombia
      </footer>
    </div>
  )
}
