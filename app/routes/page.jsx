{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 'use client'\
import \{ useState, useEffect \} from 'react'\
import \{ useRouter \} from 'next/navigation'\
import AppLayout from '../../components/layout/AppLayout'\
import Card from '../../components/ui/Card'\
import Button from '../../components/ui/Button'\
import Input from '../../components/ui/Input'\
import Badge from '../../components/ui/Badge'\
import Toggle from '../../components/ui/Toggle'\
import EmptyState from '../../components/ui/EmptyState'\
import \{ api \} from '../../lib/api'\
import \{ getToken \} from '../../lib/auth'\
import \{ formatBRL, formatDate, formatMonth, formatRelativeTime \} from '../../lib/utils'\
import toast from 'react-hot-toast'\
\
export default function RoutesPage() \{\
  const router = useRouter()\
  const [routes, setRoutes] = useState([])\
  const [loading, setLoading] = useState(true)\
  const [showForm, setShowForm] = useState(false)\
  const [submitting, setSubmitting] = useState(false)\
  const [form, setForm] = useState(\{ origin_iata: '', destination_iata: '', origin_city: '', destination_city: '', is_flexible: false, travel_date: '', flexible_month: '', alert_20_percent: true, alert_50_percent: true \})\
\
  useEffect(() => \{\
    if (!getToken()) \{ router.replace('/auth/login'); return \}\
    fetchRoutes()\
  \}, [])\
\
  async function fetchRoutes() \{\
    try \{\
      const data = await api.get('/api/routes')\
      setRoutes(data.routes || [])\
    \} catch \{ toast.error('Erro ao carregar rotas') \}\
    finally \{ setLoading(false) \}\
  \}\
\
  async function handleSubmit(e) \{\
    e.preventDefault()\
    const origin = form.origin_iata.toUpperCase().trim()\
    const dest = form.destination_iata.toUpperCase().trim()\
    if (origin.length !== 3 || dest.length !== 3) \{ toast.error('C\'f3digos IATA precisam ter 3 letras (ex: GRU, FRA)'); return \}\
    if (!form.is_flexible && !form.travel_date) \{ toast.error('Informe a data de viagem'); return \}\
    if (form.is_flexible && !form.flexible_month) \{ toast.error('Informe o m\'eas desejado'); return \}\
    setSubmitting(true)\
    try \{\
      await api.post('/api/routes', \{ origin_iata: origin, destination_iata: dest, origin_city: form.origin_city || undefined, destination_city: form.destination_city || undefined, is_flexible: form.is_flexible, travel_date: !form.is_flexible ? form.travel_date : null, flexible_month: form.is_flexible ? form.flexible_month : null, alert_20_percent: form.alert_20_percent, alert_50_percent: form.alert_50_percent \})\
      toast.success('Rota adicionada!')\
      setShowForm(false)\
      setForm(\{ origin_iata: '', destination_iata: '', origin_city: '', destination_city: '', is_flexible: false, travel_date: '', flexible_month: '', alert_20_percent: true, alert_50_percent: true \})\
      fetchRoutes()\
    \} catch (err) \{ toast.error(err.message || 'Erro ao adicionar rota') \}\
    finally \{ setSubmitting(false) \}\
  \}\
\
  async function handleDelete(id) \{\
    if (!confirm('Remover essa rota?')) return\
    try \{\
      await api.delete(`/api/routes/$\{id\}`)\
      toast.success('Rota removida')\
      setRoutes(routes.filter((r) => r.id !== id))\
    \} catch \{ toast.error('Erro ao remover rota') \}\
  \}\
\
  async function toggleAlert(route, field) \{\
    try \{\
      const updated = await api.patch(`/api/routes/$\{route.id\}`, \{ [field]: !route[field] \})\
      setRoutes(routes.map((r) => r.id === route.id ? updated.route : r))\
    \} catch \{ toast.error('Erro ao atualizar') \}\
  \}\
\
  return (\
    <AppLayout>\
      <div style=\{\{ marginBottom: '40px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' \}\}>\
        <div>\
          <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--grey-400)', letterSpacing: '0.1em', marginBottom: '8px' \}\}>\{routes.filter(r => r.active).length\} / 10 ROTAS ATIVAS</div>\
          <h1 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '38px', fontWeight: 400 \}\}>Rotas monitoradas</h1>\
        </div>\
        <Button onClick=\{() => setShowForm(!showForm)\} variant=\{showForm ? 'secondary' : 'primary'\}>\{showForm ? '\uc0\u10005  Cancelar' : '+ Adicionar rota'\}</Button>\
      </div>\
\
      \{showForm && (\
        <Card style=\{\{ marginBottom: '32px', borderLeft: '3px solid var(--black)' \}\}>\
          <h2 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 400, marginBottom: '24px' \}\}>Nova rota</h2>\
          <form onSubmit=\{handleSubmit\}>\
            <div style=\{\{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' \}\}>\
              <Input label="Origem (IATA)" placeholder="ex: GRU" value=\{form.origin_iata\} onChange=\{(e) => setForm(\{ ...form, origin_iata: e.target.value.toUpperCase() \})\} required hint="3 letras do aeroporto" />\
              <Input label="Destino (IATA)" placeholder="ex: FRA" value=\{form.destination_iata\} onChange=\{(e) => setForm(\{ ...form, destination_iata: e.target.value.toUpperCase() \})\} required hint="3 letras do aeroporto" />\
              <Input label="Cidade origem (opcional)" placeholder="ex: S\'e3o Paulo" value=\{form.origin_city\} onChange=\{(e) => setForm(\{ ...form, origin_city: e.target.value \})\} />\
              <Input label="Cidade destino (opcional)" placeholder="ex: Frankfurt" value=\{form.destination_city\} onChange=\{(e) => setForm(\{ ...form, destination_city: e.target.value \})\} />\
            </div>\
            <div style=\{\{ marginBottom: '16px' \}\}>\
              <div style=\{\{ fontSize: '13px', fontWeight: 500, color: 'var(--grey-600)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '10px' \}\}>Tipo de data</div>\
              <div style=\{\{ display: 'flex', gap: '10px' \}\}>\
                \{[\{ label: 'Data espec\'edfica', value: false \}, \{ label: 'M\'eas flex\'edvel', value: true \}].map((opt) => (\
                  <button key=\{String(opt.value)\} type="button" onClick=\{() => setForm(\{ ...form, is_flexible: opt.value, travel_date: '', flexible_month: '' \})\}\
                    style=\{\{ padding: '8px 16px', borderRadius: 'var(--radius)', border: `1px solid $\{form.is_flexible === opt.value ? 'var(--black)' : 'var(--grey-200)'\}`, background: form.is_flexible === opt.value ? 'var(--black)' : 'transparent', color: form.is_flexible === opt.value ? 'var(--white)' : 'var(--grey-600)', fontSize: '14px', cursor: 'pointer', fontFamily: 'var(--font-body)' \}\}>\
                    \{opt.label\}\
                  </button>\
                ))\}\
              </div>\
            </div>\
            \{!form.is_flexible\
              ? <Input label="Data de viagem" type="date" value=\{form.travel_date\} onChange=\{(e) => setForm(\{ ...form, travel_date: e.target.value \})\} required style=\{\{ marginBottom: '16px' \}\} />\
              : <Input label="M\'eas desejado" type="month" value=\{form.flexible_month\} onChange=\{(e) => setForm(\{ ...form, flexible_month: e.target.value \})\} required style=\{\{ marginBottom: '16px' \}\} />\
            \}\
            <div style=\{\{ background: 'var(--off-white)', borderRadius: 'var(--radius)', padding: '16px 20px', marginBottom: '20px' \}\}>\
              <div style=\{\{ fontSize: '13px', fontWeight: 500, color: 'var(--grey-600)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '4px' \}\}>Alertas para esta rota</div>\
              <Toggle label="Alerta de 20% abaixo do pre\'e7o base" hint="Deals razo\'e1veis \'97 acontecem com mais frequ\'eancia" checked=\{form.alert_20_percent\} onChange=\{(v) => setForm(\{ ...form, alert_20_percent: v \})\} />\
              <Toggle label="Alerta de 50% abaixo do pre\'e7o base" hint="Mega deals \'97 passagens muito abaixo do normal" checked=\{form.alert_50_percent\} onChange=\{(v) => setForm(\{ ...form, alert_50_percent: v \})\} />\
            </div>\
            <div style=\{\{ display: 'flex', gap: '12px' \}\}>\
              <Button type="submit" loading=\{submitting\}>Salvar rota</Button>\
              <Button type="button" variant="secondary" onClick=\{() => setShowForm(false)\}>Cancelar</Button>\
            </div>\
          </form>\
        </Card>\
      )\}\
\
      \{loading ? (\
        <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '12px' \}\}>\
          \{[1,2,3].map(i => <div key=\{i\} style=\{\{ height: '80px', background: 'var(--grey-100)', borderRadius: 'var(--radius-lg)', animation: 'pulse 1.5s infinite' \}\} />)\}\
          <style>\{`@keyframes pulse\{0%,100%\{opacity:.7\}50%\{opacity:.3\}\}`\}</style>\
        </div>\
      ) : routes.length === 0 ? (\
        <Card><EmptyState icon="\uc0\u9992 " title="Nenhuma rota ainda" description="Adicione rotas para o FareWatch come\'e7ar a monitorar pre\'e7os." action=\{<Button onClick=\{() => setShowForm(true)\}>+ Adicionar primeira rota</Button>\} /></Card>\
      ) : (\
        <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '12px' \}\}>\
          \{routes.map((route) => \{\
            const [expanded, setExpanded] = useState(false)\
            const date = route.travel_date ? formatDate(route.travel_date) : formatMonth(route.flexible_month)\
            return (\
              <Card key=\{route.id\} padding="0">\
                <div style=\{\{ padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' \}\}>\
                  <div style=\{\{ display: 'flex', alignItems: 'center', gap: '24px' \}\}>\
                    <div>\
                      <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 500, letterSpacing: '0.05em' \}\}>\
                        \{route.origin_iata\}<span style=\{\{ color: 'var(--grey-400)', margin: '0 8px', fontWeight: 300 \}\}>\uc0\u8594 </span>\{route.destination_iata\}\
                      </div>\
                      <div style=\{\{ fontSize: '12px', color: 'var(--grey-400)', marginTop: '3px' \}\}>\{date\}</div>\
                    </div>\
                    <div style=\{\{ display: 'flex', gap: '6px', flexWrap: 'wrap' \}\}>\
                      \{route.is_flexible && <Badge variant="active">flex\'edvel</Badge>\}\
                      \{route.alert_50_percent && <Badge variant="deal50">50%</Badge>\}\
                      \{route.alert_20_percent && <Badge variant="deal20">20%</Badge>\}\
                    </div>\
                  </div>\
                  <div style=\{\{ display: 'flex', alignItems: 'center', gap: '20px', flexShrink: 0 \}\}>\
                    <div style=\{\{ textAlign: 'right' \}\}>\
                      <div style=\{\{ fontSize: '18px', fontWeight: 500 \}\}>\{route.last_price_brl ? formatBRL(route.last_price_brl) : '\'97'\}</div>\
                      <div style=\{\{ fontSize: '11px', color: 'var(--grey-400)', marginTop: '2px' \}\}>\{route.last_checked_at ? `verificado $\{formatRelativeTime(route.last_checked_at)\}` : 'aguardando verifica\'e7\'e3o'\}</div>\
                    </div>\
                    <div style=\{\{ display: 'flex', gap: '6px' \}\}>\
                      <Button variant="ghost" size="sm" onClick=\{() => setExpanded(!expanded)\}>\{expanded ? '\uc0\u9650 ' : '\u9660 '\}</Button>\
                      <Button variant="ghost" size="sm" onClick=\{() => handleDelete(route.id)\} style=\{\{ color: 'var(--red)' \}\}>\uc0\u10005 </Button>\
                    </div>\
                  </div>\
                </div>\
                \{expanded && (\
                  <div style=\{\{ borderTop: '1px solid var(--grey-100)', padding: '16px 24px', background: 'var(--off-white)' \}\}>\
                    <div style=\{\{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--grey-400)', letterSpacing: '0.06em', marginBottom: '4px', textTransform: 'uppercase' \}\}>Alertas desta rota</div>\
                    <Toggle label="Alerta de 20% abaixo do pre\'e7o base" checked=\{route.alert_20_percent\} onChange=\{() => toggleAlert(route, 'alert_20_percent')\} />\
                    <Toggle label="Alerta de 50% abaixo do pre\'e7o base" checked=\{route.alert_50_percent\} onChange=\{() => toggleAlert(route, 'alert_50_percent')\} />\
                  </div>\
                )\}\
              </Card>\
            )\
          \})\}\
        </div>\
      )\}\
    </AppLayout>\
  )\
\}}