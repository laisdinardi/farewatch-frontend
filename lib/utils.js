{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 export function formatBRL(amount) \{\
  if (!amount && amount !== 0) return '\'97'\
  return new Intl.NumberFormat('pt-BR', \{ style: 'currency', currency: 'BRL' \}).format(amount)\
\}\
\
export function formatDate(dateStr) \{\
  if (!dateStr) return '\'97'\
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('pt-BR', \{ day: '2-digit', month: 'short', year: 'numeric' \})\
\}\
\
export function formatMonth(monthStr) \{\
  if (!monthStr) return '\'97'\
  return new Date(monthStr + '-01').toLocaleDateString('pt-BR', \{ month: 'long', year: 'numeric' \})\
\}\
\
export function formatRelativeTime(dateStr) \{\
  if (!dateStr) return '\'97'\
  const diff = Date.now() - new Date(dateStr).getTime()\
  const mins = Math.floor(diff / 60000)\
  if (mins < 60) return `$\{mins\}min atr\'e1s`\
  const hrs = Math.floor(mins / 60)\
  if (hrs < 24) return `$\{hrs\}h atr\'e1s`\
  return `$\{Math.floor(hrs / 24)\}d atr\'e1s`\
\}\
\
export function discountColor(pct) \{\
  if (pct >= 50) return \{ bg: '#fde8e8', text: '#9b2226' \}\
  if (pct >= 20) return \{ bg: '#d8f3dc', text: '#2d6a4f' \}\
  return \{ bg: 'var(--grey-100)', text: 'var(--grey-600)' \}\
\}}