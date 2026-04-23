{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 'use client'\
import \{ useEffect \} from 'react'\
import \{ useRouter \} from 'next/navigation'\
import \{ getToken \} from '../lib/auth'\
\
export default function Home() \{\
  const router = useRouter()\
  useEffect(() => \{\
    if (getToken()) \{\
      router.replace('/dashboard')\
    \} else \{\
      router.replace('/auth/login')\
    \}\
  \}, [router])\
\
  return (\
    <div style=\{\{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' \}\}>\
      <span style=\{\{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--grey-400)' \}\}>\
        carregando...\
      </span>\
    </div>\
  )\
\}}