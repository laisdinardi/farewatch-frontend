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
import Badge from '../../components/ui/Badge'\
import EmptyState from '../../components/ui/EmptyState'\
import \{ api \} from '../../lib/api'\
import \{ getToken \} from '../../lib/auth'\
import \{ formatBRL, discountColor \} from '../../lib/utils'\
import toast from 'react-hot-toast'\
\
export default function AlertsPage() \{\
  const router = useRouter()\
  const [alerts, setAlerts] = useState([])\
  const [loading, setLoading] = useState(true)\
\
  useEffect(() => \{\
    if (!getToken()) \{ router.replace('/auth/login'); return \}\
    api.get('/api/prices/alerts').then(d => setAlerts(d.alerts || [])).catch(() => toast.error('Erro ao carregar alertas')).finally(() => setLoading(false))\
  \}, [])\
\
  return (\
    <AppLayout>\
      <div style=\{\{ marginBottom: '40px' \}\}>\
        <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--grey-400)', letterSpacing: '0.1em', marginBottom: '8px' \}\}>HIST\'d3RICO</div>\
        <h1 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '38px', fontWeight: 400 \}\}>Alertas enviados</h1>\
      </div>\
\
      \{loading ? (\
        <Card>\
          <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '12px' \}\}>\
            \{[1,2,3,4].map(i => <div key=\{i\} style=\{\{ height: '72px', background: 'var(--grey-100)', borderRadius: 'var(--radius)', animation: 'pulse 1.5s infinite' \}\} />)\}\
            <style>\{`@keyframes pulse\{0%,100%\{opacity:.7\}50%\{opacity:.3\}\}`\}</style>\
          </div>\
        </Card>\
      ) : alerts.length === 0 ? (\
        <Card><EmptyState icon="\uc0\u9673 " title="Nenhum alerta ainda" description="Quando o FareWatch detectar um deal nas suas rotas, o hist\'f3rico vai aparecer aqui." /></Card>\
      ) : (\
        <Card padding="0">\
          <div style=\{\{ display: 'grid', gridTemplateColumns: '1fr 90px 120px 120px 110px 110px', gap: '12px', padding: '12px 24px', borderBottom: '1px solid var(--grey-100)', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--grey-400)', letterSpacing: '0.06em', textTransform: 'uppercase' \}\}>\
            <span>Rota</span><span>Desconto</span><span>Pre\'e7o</span><span>Pre\'e7o base</span><span>Canais</span><span>Data</span>\
          </div>\
          \{alerts.map((alert, i) => \{\
            const colors = discountColor(alert.discount_percent)\
            return (\
              <div key=\{alert.id\} style=\{\{ display: 'grid', gridTemplateColumns: '1fr 90px 120px 120px 110px 110px', gap: '12px', padding: '16px 24px', borderBottom: i < alerts.length - 1 ? '1px solid var(--grey-100)' : 'none', alignItems: 'center' \}\}>\
                <div>\
                  <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '15px', fontWeight: 500 \}\}>\{alert.tracked_routes?.origin_iata\} \uc0\u8594  \{alert.tracked_routes?.destination_iata\}</div>\
                  \{alert.airline && <div style=\{\{ fontSize: '12px', color: 'var(--grey-400)', marginTop: '2px' \}\}>\{alert.airline\}</div>\}\
                </div>\
                <span style=\{\{ display: 'inline-block', padding: '3px 8px', borderRadius: '3px', fontSize: '13px', fontFamily: 'var(--font-mono)', fontWeight: 500, background: colors.bg, color: colors.text \}\}>-\{Math.round(alert.discount_percent)\}%</span>\
                <span style=\{\{ fontSize: '15px', fontWeight: 500 \}\}>\{formatBRL(alert.price_brl)\}</span>\
                <span style=\{\{ fontSize: '14px', color: 'var(--grey-600)', textDecoration: 'line-through' \}\}>\{formatBRL(alert.baseline_price_brl)\}</span>\
                <div style=\{\{ display: 'flex', gap: '4px', flexWrap: 'wrap' \}\}>\
                  \{(alert.channels || []).map(ch => <Badge key=\{ch\} variant=\{ch === 'email' ? 'active' : 'mono'\}>\{ch\}</Badge>)\}\
                </div>\
                <span style=\{\{ fontSize: '12px', color: 'var(--grey-400)', fontFamily: 'var(--font-mono)' \}\}>\
                  \{new Date(alert.sent_at).toLocaleDateString('pt-BR', \{ day: '2-digit', month: 'short' \})\}\{' '\}\
                  \{new Date(alert.sent_at).toLocaleTimeString('pt-BR', \{ hour: '2-digit', minute: '2-digit' \})\}\
                </span>\
              </div>\
            )\
          \})\}\
        </Card>\
      )\}\
    </AppLayout>\
  )\
\}}