import { useState } from 'react'
import {
  Building2, Users, Mail, Phone, Send, CheckCircle2,
  AlertCircle, Loader2, ShieldCheck, Hash, FileText,
  Clock, Shield, Upload, ChevronRight,
} from 'lucide-react'

const API_BASE = 'https://web-production-95ed.up.railway.app'

function validarNIT(nit) {
  const solo = nit.replace(/[\s.\-]/g, '')
  return /^\d{7,10}$/.test(solo)
}

const RANGOS_EMPLEADOS = ['1-10', '11-50', '51-200', '201-500', '500+']

const COMO_CONOCIO = [
  { value: 'referido',  label: 'Me refirió alguien' },
  { value: 'google',    label: 'Google / búsqueda web' },
  { value: 'linkedin',  label: 'LinkedIn' },
  { value: 'evento',    label: 'Evento o conferencia' },
  { value: 'otro',      label: 'Otro' },
]

const FEATURES = [
  { icon: Shield,   color: '#6366F1', label: 'Portal de administración', desc: 'Configura tu empresa, usuarios y reportes' },
  { icon: FileText, color: '#10B981', label: 'Portal de validación',      desc: 'Revisa y aprueba incapacidades en tiempo real' },
  { icon: Upload,   color: '#F59E0B', label: 'RopoGemini',                desc: 'Recepción digital de incapacidades médicas' },
  { icon: Clock,    color: '#EC4899', label: '3 horas completas',         desc: 'Tiempo suficiente para recorrer todo el flujo' },
]

function Campo({ label, error, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{
        display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 6,
        color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em',
      }}>
        {label}
      </label>
      {children}
      {error && (
        <p style={{ margin: '4px 0 0', fontSize: 11, color: '#F87171', display: 'flex', alignItems: 'center', gap: 4 }}>
          <AlertCircle size={10} /> {error}
        </p>
      )}
    </div>
  )
}

const inputStyle = (hasError) => ({
  width: '100%', padding: '11px 14px',
  background: 'rgba(255,255,255,0.06)',
  border: `1px solid ${hasError ? 'rgba(248,113,113,0.5)' : 'rgba(255,255,255,0.1)'}`,
  borderRadius: 10, fontSize: 14, color: '#fff', outline: 'none',
})

function PantallaExito({ nombre, empresa }) {
  return (
    <div style={{ textAlign: 'center', padding: '8px 0' }}>
      <div style={{
        width: 72, height: 72, borderRadius: '50%', margin: '0 auto 20px',
        background: 'rgba(16,185,129,0.12)', border: '2px solid #10B981',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <CheckCircle2 size={36} color="#10B981" />
      </div>
      <h2 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800, color: '#fff' }}>
        ¡Solicitud recibida!
      </h2>
      <p style={{ margin: '0 0 24px', fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
        Hola <strong style={{ color: '#fff' }}>{nombre}</strong>, tu solicitud para{' '}
        <strong style={{ color: '#fff' }}>{empresa}</strong> está en revisión.
        <br />Te contactaremos en las próximas{' '}
        <strong style={{ color: '#38BDF8' }}>24 horas</strong>.
      </p>
      <div style={{
        padding: '16px 18px', borderRadius: 12,
        background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.2)',
        fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, textAlign: 'left',
      }}>
        <p style={{ margin: '0 0 6px', fontWeight: 700, color: '#38BDF8' }}>¿Qué sigue?</p>
        <p style={{ margin: '0 0 3px' }}>1. Verificamos tu empresa y aprobamos el acceso.</p>
        <p style={{ margin: '0 0 3px' }}>2. Recibes por correo tu link de registro personalizado.</p>
        <p style={{ margin: 0 }}>3. Configuras tu empresa y exploras los 3 portales durante 3h.</p>
      </div>
    </div>
  )
}

export default function App() {
  const [form, setForm] = useState({
    empresa_nombre: '',
    nit: '',
    contacto_nombre: '',
    contacto_email: '',
    contacto_telefono: '',
    cantidad_empleados: '',
    como_conocio: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [errorGlobal, setErrorGlobal] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validar = () => {
    const errs = {}
    if (!form.empresa_nombre.trim()) errs.empresa_nombre = 'Requerido'
    if (!form.nit.trim()) errs.nit = 'Requerido'
    else if (!validarNIT(form.nit)) errs.nit = 'Formato inválido. Ej: 900123456'
    if (!form.contacto_nombre.trim()) errs.contacto_nombre = 'Requerido'
    if (!form.contacto_email.trim()) errs.contacto_email = 'Requerido'
    else if (!form.contacto_email.includes('@')) errs.contacto_email = 'Correo inválido'
    if (!form.cantidad_empleados) errs.cantidad_empleados = 'Selecciona una opción'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorGlobal('')
    if (!validar()) return
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/demo/solicitar`, {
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
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || `Error ${res.status}`)
      setEnviado(true)
    } catch (e) {
      setErrorGlobal(e.message || 'Error al enviar. Intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #0a0f1e 0%, #0d1529 50%, #080d1a 100%)',
    }}>

      {/* Header */}
      <header style={{
        padding: '18px 32px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'rgba(255,255,255,0.02)',
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: 9,
          background: 'linear-gradient(135deg, #0EA5E9, #0284C7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(14,165,233,0.35)',
        }}>
          <ShieldCheck size={17} color="#fff" />
        </div>
        <span style={{ fontWeight: 800, fontSize: 15, color: '#fff', letterSpacing: '-0.02em' }}>
          NeuroBareza
        </span>
        <span style={{
          marginLeft: 4, fontSize: 11, fontWeight: 600, padding: '2px 9px',
          borderRadius: 99, background: 'rgba(14,165,233,0.1)',
          border: '1px solid rgba(14,165,233,0.2)', color: '#38BDF8',
        }}>
          Demo gratuito
        </span>
      </header>

      {/* Main grid */}
      <div style={{
        maxWidth: 980, margin: '0 auto', padding: '52px 24px 80px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 52, alignItems: 'start',
      }}>

        {/* Columna izquierda */}
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.2)',
            borderRadius: 99, padding: '4px 12px', marginBottom: 20,
          }}>
            <Clock size={11} color="#38BDF8" />
            <span style={{ fontSize: 11, color: '#38BDF8', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              3 horas · acceso completo
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 800,
            lineHeight: 1.15, letterSpacing: '-0.03em', color: '#fff',
            margin: '0 0 16px',
          }}>
            Prueba la gestión de incapacidades médicas en tu empresa
          </h1>

          <p style={{
            fontSize: 15, color: 'rgba(255,255,255,0.4)',
            lineHeight: 1.7, margin: '0 0 36px',
          }}>
            Explora el flujo completo: desde que el empleado sube su incapacidad
            hasta que queda validada y radicada. Sin tarjeta de crédito.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FEATURES.map(f => (
              <div key={f.label} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 12,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 9, flexShrink: 0,
                  background: `${f.color}18`, border: `1px solid ${f.color}28`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <f.icon size={15} color={f.color} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: '0 0 1px', fontSize: 13, fontWeight: 700, color: '#fff' }}>
                    {f.label}
                  </p>
                  <p style={{ margin: 0, fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
                    {f.desc}
                  </p>
                </div>
                <ChevronRight size={13} color="rgba(255,255,255,0.12)" />
              </div>
            ))}
          </div>

          <p style={{ marginTop: 24, fontSize: 11, color: 'rgba(255,255,255,0.18)', lineHeight: 1.6 }}>
            Los datos del demo se eliminan automáticamente al vencer.
            Si decides contratar, tu configuración se transfiere sin re-registro.
          </p>
        </div>

        {/* Formulario */}
        <div style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: 22, padding: '28px 26px',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 20px 70px rgba(0,0,0,0.45)',
          position: 'sticky', top: 32,
        }}>
          {enviado ? (
            <PantallaExito nombre={form.contacto_nombre} empresa={form.empresa_nombre} />
          ) : (
            <>
              <h2 style={{ margin: '0 0 4px', fontSize: 17, fontWeight: 800, color: '#fff' }}>
                Solicitar demo gratuito
              </h2>
              <p style={{ margin: '0 0 22px', fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
                Sin compromiso · Te respondemos en menos de 24h
              </p>

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 12px' }}>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <Campo label="Nombre de la empresa *" error={errors.empresa_nombre}>
                      <div style={{ position: 'relative' }}>
                        <Building2 size={13} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                        <input value={form.empresa_nombre} onChange={e => set('empresa_nombre', e.target.value)} placeholder="Empresa XYZ S.A.S." style={{ ...inputStyle(errors.empresa_nombre), paddingLeft: 30 }} />
                      </div>
                    </Campo>
                  </div>

                  <Campo label="NIT *" error={errors.nit}>
                    <div style={{ position: 'relative' }}>
                      <Hash size={12} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                      <input value={form.nit} onChange={e => set('nit', e.target.value)} placeholder="900123456" style={{ ...inputStyle(errors.nit), paddingLeft: 28 }} />
                    </div>
                    {form.nit && !errors.nit && validarNIT(form.nit) && (
                      <p style={{ margin: '3px 0 0', fontSize: 10, color: '#34D399', display: 'flex', alignItems: 'center', gap: 3 }}>
                        <CheckCircle2 size={9} /> Válido
                      </p>
                    )}
                  </Campo>

                  <Campo label="N.° empleados *" error={errors.cantidad_empleados}>
                    <div style={{ position: 'relative' }}>
                      <Users size={12} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)', pointerEvents: 'none' }} />
                      <select value={form.cantidad_empleados} onChange={e => set('cantidad_empleados', e.target.value)} style={{ ...inputStyle(errors.cantidad_empleados), paddingLeft: 28, cursor: 'pointer', appearance: 'none', width: '100%' }}>
                        <option value="">Seleccionar...</option>
                        {RANGOS_EMPLEADOS.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </Campo>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <Campo label="Tu nombre completo *" error={errors.contacto_nombre}>
                      <input value={form.contacto_nombre} onChange={e => set('contacto_nombre', e.target.value)} placeholder="Juan Rodríguez" style={inputStyle(errors.contacto_nombre)} />
                    </Campo>
                  </div>

                  <Campo label="Correo *" error={errors.contacto_email}>
                    <div style={{ position: 'relative' }}>
                      <Mail size={12} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                      <input type="email" value={form.contacto_email} onChange={e => set('contacto_email', e.target.value)} placeholder="juan@empresa.com" style={{ ...inputStyle(errors.contacto_email), paddingLeft: 28 }} />
                    </div>
                  </Campo>

                  <Campo label="Teléfono">
                    <div style={{ position: 'relative' }}>
                      <Phone size={12} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                      <input value={form.contacto_telefono} onChange={e => set('contacto_telefono', e.target.value)} placeholder="+57 300 0000000" style={{ ...inputStyle(false), paddingLeft: 28 }} />
                    </div>
                  </Campo>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <Campo label="¿Cómo nos conociste?">
                      <select value={form.como_conocio} onChange={e => set('como_conocio', e.target.value)} style={{ ...inputStyle(false), cursor: 'pointer', appearance: 'none', width: '100%' }}>
                        <option value="">Opcional...</option>
                        {COMO_CONOCIO.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </Campo>
                  </div>
                </div>

                {errorGlobal && (
                  <div style={{
                    display: 'flex', gap: 8, padding: '9px 12px', borderRadius: 9, marginBottom: 12,
                    background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                    fontSize: 12, color: '#FCA5A5', alignItems: 'center',
                  }}>
                    <AlertCircle size={13} color="#F87171" style={{ flexShrink: 0 }} />
                    {errorGlobal}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%', padding: '12px', borderRadius: 11,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    background: loading ? 'rgba(14,165,233,0.3)' : 'linear-gradient(135deg, #0EA5E9, #0284C7)',
                    border: 'none', color: '#fff', fontWeight: 700, fontSize: 14,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                    boxShadow: loading ? 'none' : '0 5px 20px rgba(14,165,233,0.4)',
                  }}
                >
                  {loading
                    ? <><Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> Enviando...</>
                    : <><Send size={15} /> Solicitar demo gratuito</>
                  }
                </button>

                <p style={{ textAlign: 'center', margin: '10px 0 0', fontSize: 10, color: 'rgba(255,255,255,0.15)' }}>
                  Sin tarjeta de crédito · Aprobación en menos de 24h · Datos eliminados al vencer
                </p>
              </form>
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '18px 24px', textAlign: 'center',
        fontSize: 11, color: 'rgba(255,255,255,0.15)',
      }}>
        NeuroBareza © {new Date().getFullYear()} — Gestión de incapacidades médicas · Colombia
      </footer>

      <style>{`
        @media (max-width: 680px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
