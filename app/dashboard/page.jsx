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
import EmptyState from '../../components/ui/EmptyState'\
import \{ api \} from '../../lib/api'\
import \{ getToken, getUser \} from '../../lib/auth'\
import \{ formatBRL, formatDate, formatMonth, formatRelativeTime, discountColor \} from '../../lib/utils'\
import toast from 'react-hot-toast'\
\
export default function DashboardPage() \{\
  const router = useRouter()\
  const [routes, setRoutes] = useState([])\
  const [alerts, setAlerts] = useState([])\
  const [loadingRoutes, setLoadingRoutes] = useState(true)\
  const [loadingAlerts, setLoadingAlerts] = useState(true)\
  const [checkingPrices, setCheckingPrices] = useState(false)\
  const user = getUser()\
\
  useEffect(() => \{\
    if (!getToken()) \{ router.replace('/auth/login'); return \}\
    fetchData()\
  \}, [])\
\
  async function fetchData() \{\
    try \{\
      const [routesData, alertsData] = await Promise.all([\
        api.get('/api/routes'),\
        api.get('/api/prices/alerts'),\
      ])\
      setRoutes(routesData.routes || [])\
      setAlerts((alertsData.alerts || []).slice(0, 5))\
    \} catch \{ toast.error('Erro ao carregar dados') \}\
    finally \{ setLoadingRoutes(false); setLoadingAlerts(false) \}\
  \}\
\
  async function handleCheckNow() \{\
    setCheckingPrices(true)\
    try \{\
      await api.post('/api/prices/check-now', \{\})\
      toast.success('Verifica\'e7\'e3o iniciada! Pode levar alguns minutos.')\
    \} catch \{ toast.error('Erro ao iniciar verifica\'e7\'e3o') \}\
    finally \{ setCheckingPrices(false) \}\
  \}\
\
  const activeRoutes = routes.filter((r) => r.active)\
  const bestDeal = alerts[0]\
\
  return (\
    <AppLayout>\
      <div style=\{\{ marginBottom: '40px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' \}\}>\
        <div>\
          <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--grey-400)', letterSpacing: '0.1em', marginBottom: '8px' \}\}>\
            BOM DIA, \{(user?.name || 'VIAJANTE').toUpperCase()\}\
          </div>\
          <h1 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '38px', fontWeight: 400 \}\}>Dashboard</h1>\
        </div>\
        <Button onClick=\{handleCheckNow\} loading=\{checkingPrices\} variant="secondary" size="sm">\
          \uc0\u8635  Verificar pre\'e7os agora\
        </Button>\
      </div>\
\
      <div style=\{\{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '40px' \}\}>\
        \{[\
          \{ label: 'Rotas monitoradas', value: activeRoutes.length, sub: 'ativas' \},\
          \{ label: 'Alertas enviados', value: alerts.length, sub: '\'faltimos 30 dias' \},\
          \{ label: 'Melhor desconto', value: bestDeal ? `$\{Math.round(bestDeal.discount_percent)\}%` : '\'97', sub: bestDeal ? `$\{bestDeal.tracked_routes?.origin_iata\}\uc0\u8594 $\{bestDeal.tracked_routes?.destination_iata\}` : 'nenhum ainda', highlight: bestDeal?.discount_percent >= 50 \},\
        ].map((s) => (\
          <div key=\{s.label\} style=\{\{ background: 'var(--white)', border: '1px solid var(--grey-100)', borderRadius: 'var(--radius-lg)', padding: '20px 24px', boxShadow: 'var(--shadow)' \}\}>\
            <div style=\{\{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--grey-400)', letterSpacing: '0.06em', marginBottom: '8px', textTransform: 'uppercase' \}\}>\{s.label\}</div>\
            <div style=\{\{ fontFamily: 'var(--font-display)', fontSize: '36px', color: s.highlight ? 'var(--red)' : 'var(--black)', lineHeight: 1, marginBottom: '4px' \}\}>\{s.value\}</div>\
            <div style=\{\{ fontSize: '12px', color: 'var(--grey-400)' \}\}>\{s.sub\}</div>\
          </div>\
        ))\}\
      </div>\
\
      <div style=\{\{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' \}\}>\
        <Card>\
          <div style=\{\{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' \}\}>\
            <h2 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 400 \}\}>Suas rotas</h2>\
            <a href="/routes" style=\{\{ fontSize: '13px', color: 'var(--grey-400)', borderBottom: '1px solid var(--grey-200)' \}\}>ver todas \uc0\u8594 </a>\
          </div>\
          \{loadingRoutes ? <Skeleton /> : activeRoutes.length === 0 ? (\
            <EmptyState icon="\uc0\u9992 " title="Nenhuma rota ainda" description="Adicione sua primeira rota para come\'e7ar." action=\{<Button onClick=\{() => router.push('/routes')\} size="sm">Adicionar rota</Button>\} />\
          ) : (\
            <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '10px' \}\}>\
              \{activeRoutes.slice(0, 4).map((route) => (\
                <div key=\{route.id\} style=\{\{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: 'var(--off-white)', borderRadius: 'var(--radius)' \}\}>\
                  <div>\
                    <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 500 \}\}>\{route.origin_iata\} \uc0\u8594  \{route.destination_iata\}</div>\
                    <div style=\{\{ fontSize: '12px', color: 'var(--grey-400)', marginTop: '2px' \}\}>\{route.travel_date ? formatDate(route.travel_date) : formatMonth(route.flexible_month)\}</div>\
                  </div>\
                  <div style=\{\{ textAlign: 'right' \}\}>\
                    <div style=\{\{ fontSize: '14px', fontWeight: 500 \}\}>\{route.last_price_brl ? formatBRL(route.last_price_brl) : '\'97'\}</div>\
                    \{route.last_checked_at && <div style=\{\{ fontSize: '11px', color: 'var(--grey-400)', marginTop: '2px' \}\}>\{formatRelativeTime(route.last_checked_at)\}</div>\}\
                  </div>\
                </div>\
              ))\}\
            </div>\
          )\}\
        </Card>\
\
        <Card>\
          <div style=\{\{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' \}\}>\
            <h2 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 400 \}\}>Alertas recentes</h2>\
            <a href="/alerts" style=\{\{ fontSize: '13px', color: 'var(--grey-400)', borderBottom: '1px solid var(--grey-200)' \}\}>ver todos \uc0\u8594 </a>\
          </div>\
          \{loadingAlerts ? <Skeleton /> : alerts.length === 0 ? (\
            <EmptyState icon="\uc0\u9673 " title="Nenhum alerta ainda" description="Quando encontrarmos um deal, ele aparece aqui." />\
          ) : (\
            <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '10px' \}\}>\
              \{alerts.map((alert) => \{\
                const colors = discountColor(alert.discount_percent)\
                return (\
                  <div key=\{alert.id\} style=\{\{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: 'var(--off-white)', borderRadius: 'var(--radius)' \}\}>\
                    <div>\
                      <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 500 \}\}>\{alert.tracked_routes?.origin_iata\} \uc0\u8594  \{alert.tracked_routes?.destination_iata\}</div>\
                      <div style=\{\{ fontSize: '11px', color: 'var(--grey-400)', marginTop: '2px' \}\}>\{formatRelativeTime(alert.sent_at)\}</div>\
                    </div>\
                    <div style=\{\{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' \}\}>\
                      <div style=\{\{ fontSize: '14px', fontWeight: 500 \}\}>\{formatBRL(alert.price_brl)\}</div>\
                      <span style=\{\{ fontSize: '11px', fontFamily: 'var(--font-mono)', padding: '2px 6px', borderRadius: '3px', background: colors.bg, color: colors.text, fontWeight: 500 \}\}>-\{Math.round(alert.discount_percent)\}%</span>\
                    </div>\
                  </div>\
                )\
              \})\}\
            </div>\
          )\}\
        </Card>\
      </div>\
    </AppLayout>\
  )\
\}\
\
function Skeleton() \{\
  return (\
    <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '10px' \}\}>\
      \{[1,2,3].map((i) => <div key=\{i\} style=\{\{ height: '56px', background: 'var(--grey-100)', borderRadius: 'var(--radius)', animation: 'pulse 1.5s infinite' \}\} />)\}\
      <style>\{`@keyframes pulse\{0%,100%\{opacity:.6\}50%\{opacity:.3\}\}`\}</style>\
    </div>\
  )\
\}}