{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 'use client'\
import \{ usePathname, useRouter \} from 'next/navigation'\
import \{ clearAuth, getUser \} from '../../lib/auth'\
\
const navItems = [\
  \{ href: '/dashboard', label: 'Dashboard', icon: '\uc0\u9672 ' \},\
  \{ href: '/routes', label: 'Rotas', icon: '\uc0\u10022 ' \},\
  \{ href: '/alerts', label: 'Alertas', icon: '\uc0\u9673 ' \},\
  \{ href: '/settings', label: 'Configura\'e7\'f5es', icon: '\uc0\u9678 ' \},\
]\
\
export default function AppLayout(\{ children \}) \{\
  const pathname = usePathname()\
  const router = useRouter()\
  const user = getUser()\
\
  function handleLogout() \{\
    clearAuth()\
    router.replace('/auth/login')\
  \}\
\
  return (\
    <div style=\{\{ display: 'flex', minHeight: '100vh', background: 'var(--off-white)' \}\}>\
      <aside style=\{\{ width: '220px', flexShrink: 0, background: 'var(--black)', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 10 \}\}>\
        <div style=\{\{ padding: '32px 28px 24px' \}\}>\
          <div style=\{\{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--white)' \}\}>\
            Fare<span style=\{\{ color: 'var(--accent)' \}\}>Watch</span>\
          </div>\
          <div style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--grey-600)', marginTop: '2px', letterSpacing: '0.08em' \}\}>FLIGHT ALERTS</div>\
        </div>\
        <nav style=\{\{ flex: 1, padding: '8px 16px' \}\}>\
          \{navItems.map((item) => \{\
            const active = pathname === item.href\
            return (\
              <a key=\{item.href\} href=\{item.href\} style=\{\{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: 'var(--radius)', marginBottom: '2px', background: active ? 'rgba(247,245,240,0.08)' : 'transparent', color: active ? 'var(--white)' : 'var(--grey-600)', fontSize: '14px', fontWeight: active ? 500 : 400, transition: 'all 0.15s ease', textDecoration: 'none' \}\}>\
                <span style=\{\{ fontSize: '14px', color: active ? 'var(--accent)' : 'var(--grey-600)' \}\}>\{item.icon\}</span>\
                \{item.label\}\
                \{active && <span style=\{\{ marginLeft: 'auto', width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent)' \}\} />\}\
              </a>\
            )\
          \})\}\
        </nav>\
        <div style=\{\{ padding: '20px 28px', borderTop: '1px solid rgba(255,255,255,0.06)' \}\}>\
          <div style=\{\{ fontSize: '13px', color: 'var(--grey-600)', fontFamily: 'var(--font-mono)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' \}\}>\
            \{user?.email || '\'97'\}\
          </div>\
          <button onClick=\{handleLogout\} style=\{\{ marginTop: '8px', fontSize: '12px', color: 'var(--grey-600)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'var(--font-body)' \}\}>\
            sair \uc0\u8594 \
          </button>\
        </div>\
      </aside>\
      <main style=\{\{ marginLeft: '220px', flex: 1, minHeight: '100vh', padding: '40px 48px', maxWidth: 'calc(100vw - 220px)' \}\}>\
        \{children\}\
      </main>\
    </div>\
  )\
\}}