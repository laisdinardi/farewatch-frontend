{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 export default function Badge(\{ children, variant = 'default' \}) \{\
  const variants = \{\
    default: \{ background: 'var(--grey-100)', color: 'var(--grey-600)' \},\
    deal50: \{ background: 'var(--red-light)', color: 'var(--red)' \},\
    deal20: \{ background: 'var(--green-light)', color: 'var(--green)' \},\
    active: \{ background: '#e8f4fd', color: '#1a6fa8' \},\
    mono: \{ background: 'var(--black)', color: 'var(--white)' \},\
  \}\
  return (\
    <span style=\{\{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 8px', borderRadius: '3px', fontSize: '12px', fontWeight: 500, letterSpacing: '0.03em', fontFamily: 'var(--font-mono)', ...variants[variant] \}\}>\
      \{children\}\
    </span>\
  )\
\}}