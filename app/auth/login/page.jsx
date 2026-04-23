{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 'use client'\
import \{ useState \} from 'react'\
import \{ useRouter \} from 'next/navigation'\
import \{ setAuth \} from '../../../lib/auth'\
import \{ api \} from '../../../lib/api'\
import Button from '../../../components/ui/Button'\
import Input from '../../../components/ui/Input'\
import toast from 'react-hot-toast'\
\
export default function LoginPage() \{\
  const router = useRouter()\
  const [email, setEmail] = useState('')\
  const [password, setPassword] = useState('')\
  const [loading, setLoading] = useState(false)\
\
  async function handleLogin(e) \{\
    e.preventDefault()\
    setLoading(true)\
    try \{\
      const data = await api.post('/api/auth/login', \{ email, password \})\
      setAuth(data.token, data.user)\
      toast.success('Bem-vindo de volta!')\
      router.replace('/dashboard')\
    \} catch (err) \{\
      toast.error(err.message || 'Email ou senha inv\'e1lidos')\
    \} finally \{\
      setLoading(false)\
    \}\
  \}\
\
  return (\
    <div style=\{\{ minHeight: '100vh', background: 'var(--white)', display: 'flex' \}\}>\
      <div style=\{\{ width: '45%', background: 'var(--black)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '48px', position: 'relative', overflow: 'hidden' \}\}>\
        <div style=\{\{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(200,184,154,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(200,184,154,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' \}\} />\
        <div style=\{\{ fontFamily: 'var(--font-display)', fontSize: '26px', color: 'var(--white)' \}\}>\
          Fare<span style=\{\{ color: 'var(--accent)' \}\}>Watch</span>\
        </div>\
        <div>\
          <div style=\{\{ fontFamily: 'var(--font-display)', fontSize: '42px', color: 'var(--white)', lineHeight: 1.2, marginBottom: '20px' \}\}>\
            Passagens<br /><span style=\{\{ color: 'var(--accent)', fontStyle: 'italic' \}\}>baratas</span><br />sem esfor\'e7o.\
          </div>\
          <p style=\{\{ fontSize: '14px', color: 'var(--grey-600)', lineHeight: 1.7, maxWidth: '320px' \}\}>\
            Monitore rotas, detecte quedas de pre\'e7o e receba alertas no email e Telegram automaticamente.\
          </p>\
        </div>\
        <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--grey-600)', display: 'flex', gap: '16px', flexWrap: 'wrap' \}\}>\
          \{['GRU\uc0\u8594 LIS', 'GIG\u8594 CDG', 'CNF\u8594 MIA', 'BSB\u8594 FRA'].map((r) => (\
            <span key=\{r\} style=\{\{ padding: '4px 10px', border: '1px solid rgba(200,184,154,0.15)', borderRadius: '3px' \}\}>\{r\}</span>\
          ))\}\
        </div>\
      </div>\
      <div style=\{\{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px' \}\}>\
        <div style=\{\{ width: '100%', maxWidth: '380px' \}\}>\
          <h1 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '32px', marginBottom: '8px' \}\}>Entrar</h1>\
          <p style=\{\{ fontSize: '14px', color: 'var(--grey-400)', marginBottom: '36px' \}\}>\
            N\'e3o tem conta?\{' '\}\
            <a href="/auth/signup" style=\{\{ color: 'var(--black)', fontWeight: 500, borderBottom: '1px solid var(--grey-200)' \}\}>Criar conta</a>\
          </p>\
          <form onSubmit=\{handleLogin\} style=\{\{ display: 'flex', flexDirection: 'column', gap: '20px' \}\}>\
            <Input label="Email" type="email" placeholder="seu@email.com" value=\{email\} onChange=\{(e) => setEmail(e.target.value)\} required />\
            <Input label="Senha" type="password" placeholder="\'95\'95\'95\'95\'95\'95\'95\'95" value=\{password\} onChange=\{(e) => setPassword(e.target.value)\} required />\
            <Button type="submit" loading=\{loading\} fullWidth size="lg">Entrar</Button>\
          </form>\
        </div>\
      </div>\
    </div>\
  )\
\}}