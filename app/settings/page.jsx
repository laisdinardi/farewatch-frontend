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
import Toggle from '../../components/ui/Toggle'\
import \{ api \} from '../../lib/api'\
import \{ getToken, getUser, setAuth \} from '../../lib/auth'\
import toast from 'react-hot-toast'\
\
export default function SettingsPage() \{\
  const router = useRouter()\
  const [user, setUser] = useState(null)\
  const [loading, setLoading] = useState(true)\
  const [saving, setSaving] = useState(false)\
  const [telegramLink, setTelegramLink] = useState(null)\
  const [loadingTelegram, setLoadingTelegram] = useState(false)\
\
  useEffect(() => \{\
    if (!getToken()) \{ router.replace('/auth/login'); return \}\
    api.get('/api/auth/me').then(d => setUser(d.user)).catch(() => toast.error('Erro ao carregar')).finally(() => setLoading(false))\
  \}, [])\
\
  async function handleSave() \{\
    setSaving(true)\
    try \{\
      const data = await api.patch('/api/auth/me', \{ name: user.name, notify_email: user.notify_email, notify_telegram: user.notify_telegram, alert_threshold_20: user.alert_threshold_20, alert_threshold_50: user.alert_threshold_50 \})\
      setUser(data.user)\
      const stored = getUser()\
      if (stored) setAuth(getToken(), \{ ...stored, name: data.user.name \})\
      toast.success('Configura\'e7\'f5es salvas!')\
    \} catch \{ toast.error('Erro ao salvar') \}\
    finally \{ setSaving(false) \}\
  \}\
\
  async function handleGenerateTelegramLink() \{\
    setLoadingTelegram(true)\
    try \{\
      const data = await api.post('/api/telegram/link', \{\})\
      setTelegramLink(data.deepLink)\
    \} catch \{ toast.error('Erro ao gerar link do Telegram') \}\
    finally \{ setLoadingTelegram(false) \}\
  \}\
\
  const update = (field, value) => setUser(prev => (\{ ...prev, [field]: value \}))\
\
  if (loading || !user) return <AppLayout><div style=\{\{ color: 'var(--grey-400)', fontFamily: 'var(--font-mono)', fontSize: '13px' \}\}>carregando...</div></AppLayout>\
\
  return (\
    <AppLayout>\
      <div style=\{\{ marginBottom: '40px' \}\}>\
        <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--grey-400)', letterSpacing: '0.1em', marginBottom: '8px' \}\}>PREFER\'caNCIAS</div>\
        <h1 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '38px', fontWeight: 400 \}\}>Configura\'e7\'f5es</h1>\
      </div>\
\
      <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '640px' \}\}>\
        <Card>\
          <Section>Perfil</Section>\
          <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '16px' \}\}>\
            <Input label="Nome" value=\{user.name || ''\} onChange=\{(e) => update('name', e.target.value)\} />\
            <Input label="Email" value=\{user.email\} disabled hint="Email n\'e3o pode ser alterado" />\
          </div>\
        </Card>\
\
        <Card>\
          <Section>Canais de notifica\'e7\'e3o</Section>\
          <Toggle label="Notifica\'e7\'f5es por email" hint=\{`Alertas enviados para $\{user.email\}`\} checked=\{user.notify_email\} onChange=\{(v) => update('notify_email', v)\} />\
          <Toggle label="Notifica\'e7\'f5es pelo Telegram" hint=\{user.telegram_chat_id ? 'Conta vinculada' : 'Vincule sua conta abaixo'\} checked=\{user.notify_telegram\} onChange=\{(v) => update('notify_telegram', v)\} />\
        </Card>\
\
        <Card>\
          <Section>Conectar Telegram</Section>\
          \{user.telegram_chat_id ? (\
            <div style=\{\{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', background: 'var(--green-light)', borderRadius: 'var(--radius)', marginBottom: '16px' \}\}>\
              <span>\uc0\u10003 </span>\
              <div>\
                <div style=\{\{ fontSize: '14px', fontWeight: 500, color: 'var(--green)' \}\}>Telegram vinculado</div>\
                <div style=\{\{ fontSize: '12px', color: 'var(--green)', marginTop: '2px' \}\}>Chat ID: \{user.telegram_chat_id\}</div>\
              </div>\
            </div>\
          ) : (\
            <div style=\{\{ padding: '14px 16px', background: 'var(--off-white)', borderRadius: 'var(--radius)', marginBottom: '16px', fontSize: '14px', color: 'var(--grey-600)', lineHeight: 1.6 \}\}>\
              Seu Telegram ainda n\'e3o est\'e1 vinculado.\
            </div>\
          )\}\
          <ol style=\{\{ paddingLeft: '20px', fontSize: '14px', color: 'var(--grey-600)', lineHeight: 2, marginBottom: '16px' \}\}>\
            <li>Clique em "Gerar link de vincula\'e7\'e3o"</li>\
            <li>Clique no link para abrir o Telegram</li>\
            <li>Envie <code style=\{\{ fontFamily: 'var(--font-mono)', background: 'var(--grey-100)', padding: '1px 5px', borderRadius: '3px' \}\}>/start</code> para o bot</li>\
            <li>Pronto! Conta vinculada</li>\
          </ol>\
          <Button onClick=\{handleGenerateTelegramLink\} loading=\{loadingTelegram\} variant=\{user.telegram_chat_id ? 'secondary' : 'primary'\}>\
            \{user.telegram_chat_id ? '\uc0\u8635  Gerar novo link' : 'Gerar link de vincula\'e7\'e3o'\}\
          </Button>\
          \{telegramLink && (\
            <div style=\{\{ marginTop: '16px', padding: '14px 16px', background: 'var(--off-white)', borderRadius: 'var(--radius)', border: '1px solid var(--grey-200)' \}\}>\
              <div style=\{\{ fontSize: '12px', color: 'var(--grey-400)', marginBottom: '8px', fontFamily: 'var(--font-mono)' \}\}>LINK GERADO (v\'e1lido por 1 hora)</div>\
              <a href=\{telegramLink\} target="_blank" rel="noopener noreferrer" style=\{\{ display: 'inline-block', padding: '10px 20px', background: '#0088cc', color: '#fff', borderRadius: 'var(--radius)', fontSize: '14px', fontWeight: 500 \}\}>\
                \uc0\u9992  Abrir no Telegram\
              </a>\
            </div>\
          )\}\
        </Card>\
\
        <Card>\
          <Section>Prefer\'eancias de alerta</Section>\
          <Toggle label="Receber alertas de 20% de desconto" hint="Deals razo\'e1veis \'97 acontecem com mais frequ\'eancia" checked=\{user.alert_threshold_20\} onChange=\{(v) => update('alert_threshold_20', v)\} />\
          <Toggle label="Receber alertas de 50% de desconto" hint="Mega deals \'97 passagens muito abaixo do normal" checked=\{user.alert_threshold_50\} onChange=\{(v) => update('alert_threshold_50', v)\} />\
        </Card>\
\
        <div style=\{\{ display: 'flex', justifyContent: 'flex-end', paddingBottom: '40px' \}\}>\
          <Button onClick=\{handleSave\} loading=\{saving\} size="lg">Salvar configura\'e7\'f5es</Button>\
        </div>\
      </div>\
    </AppLayout>\
  )\
\}\
\
function Section(\{ children \}) \{\
  return <div style=\{\{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--grey-400)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid var(--grey-100)' \}\}>\{children\}</div>\
\}}