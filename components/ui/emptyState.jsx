{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 export default function EmptyState(\{ icon, title, description, action \}) \{\
  return (\
    <div style=\{\{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 24px', textAlign: 'center', gap: '12px' \}\}>\
      \{icon && <div style=\{\{ fontSize: '40px', marginBottom: '8px', opacity: 0.4, filter: 'grayscale(1)' \}\}>\{icon\}</div>\}\
      <h3 style=\{\{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '22px', color: 'var(--black)' \}\}>\{title\}</h3>\
      \{description && <p style=\{\{ fontSize: '14px', color: 'var(--grey-400)', maxWidth: '320px', lineHeight: 1.6 \}\}>\{description\}</p>\}\
      \{action && <div style=\{\{ marginTop: '8px' \}\}>\{action\}</div>\}\
    </div>\
  )\
\}}