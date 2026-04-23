{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ getToken, clearAuth \} from './auth'\
\
const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'\
\
async function request(path, options = \{\}) \{\
  const token = getToken()\
  const headers = \{\
    'Content-Type': 'application/json',\
    ...(token ? \{ Authorization: `Bearer $\{token\}` \} : \{\}),\
    ...options.headers,\
  \}\
  const res = await fetch(`$\{BASE\}$\{path\}`, \{ ...options, headers \})\
  if (res.status === 401) \{\
    clearAuth()\
    window.location.href = '/auth/login'\
    return\
  \}\
  const data = await res.json()\
  if (!res.ok) throw new Error(data.error || 'Algo deu errado')\
  return data\
\}\
\
export const api = \{\
  get: (path) => request(path),\
  post: (path, body) => request(path, \{ method: 'POST', body: JSON.stringify(body) \}),\
  patch: (path, body) => request(path, \{ method: 'PATCH', body: JSON.stringify(body) \}),\
  delete: (path) => request(path, \{ method: 'DELETE' \}),\
\}}