{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 'use client'\
import \{ useState \} from 'react'\
import \{ useRouter \} from 'next/navigation'\
import \{ api \} from '../../../lib/api'\
import Button from '../../../components/ui/Button'\
import Input from '../../../components/ui/Input'\
import toast from 'react-hot-toast'\
\
export default function SignupPage() \{\
  const router = useRouter()\
  const [name, setName] = useState('')\
  const [email, setEmail] = useState('')\
  const [password, setPassword] = useState('')\
  const [loading, setLoading] = useState(false)\
\
  async function handleSignup(e) \{\
    e.preventDefault()\
    if (password.length < 8) \{ toast.error('Senha precisa ter ao menos 8 caracteres'); return \}\
    setLoading(true)\
    try \{\
      await api.post('/api/auth/signup', \{ name, email, password \})\
      toast.success('Conta criada! Verifique seu email para confirmar.')\
      router.replace('/auth/login')\
    \} catch (err) \{\
      toast.error(err.message || 'Erro ao criar conta')\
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
            Nunca pague<br /><span style=\{\{ color: 'var(--accent)', fontStyle: 'italic' \}\}>caro</span><br />de novo.\
          </div>\
          <p style=\{\{ fontSize: '14px', color: 'var(--grey-600)', lineHeight: 1.7, maxWidth: '300px' \}\}>\
            Crie sua conta gratuita e comece a monitorar suas rotas favoritas em menos de 2 minutos.\
          </p>\
        </div>\
        <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '12px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--grey-600)' \}\}>\
          \{['\uc0\u10003  Alertas por email e Telegram', '\u10003  Hist\'f3rico de pre\'e7os', '\u10003  At\'e9 10 rotas monitoradas', '\u10003  100% gratuito'].map((f) => (\
            <div key=\{f\}>\{f\}</div>\
          ))\}\
        </div>\
      </div>\
      <div style=\{\{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px' \}\}>\
        <div style=\{\{ width: '100%', maxWidth: '380px' \}\}>\
          <h1 style=\{\{ fontFamily: 'var(--font-display)', fontSize: '32px', marginBottom: '8px' \}\}>Criar conta</h1>\
          <p style=\{\{ fontSize: '14px', color: 'var(--grey-400)', marginBottom: '36px' \}\}>\
            J\'e1 tem conta?\{' '\}\
            <a href="/auth/login" style=\{\{ color: 'var(--black)', fontWeight: 500, borderBottom: '1px solid var(--grey-200)' \}\}>Entrar</a>\
          </p>\
          <form onSubmit=\{handleSignup\} style=\{\{ display: 'flex', flexDirection: 'column', gap: '20px' \}\}>\
            <Input label="Nome" placeholder="Seu nome" value=\{name\} onChange=\{(e) => setName(e.target.value)\} />\
            <Input label="Email" type="email" placeholder="seu@email.com" value=\{email\} onChange=\{(e) => setEmail(e.target.value)\} required />\
            <Input label="Senha" type="password" placeholder="m\'ednimo 8 caracteres" value=\{password\} onChange=\{(e) => setPassword(e.target.value)\} required />\
            <Button type="submit" loading=\{loading\} fullWidth size="lg">Criar conta gr\'e1tis</Button>\
          </form>\
        </div>\
      </div>\
    </div>\
  )\
\}}