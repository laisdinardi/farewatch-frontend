{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 'use client'\
\
export default function Button(\{ children, variant = 'primary', size = 'md', loading = false, disabled = false, fullWidth = false, onClick, type = 'button', style: extraStyle = \{\} \}) \{\
  const base = \{\
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',\
    fontFamily: 'var(--font-body)', fontWeight: 500, letterSpacing: '0.02em',\
    borderRadius: 'var(--radius)', transition: 'all 0.15s ease',\
    cursor: disabled || loading ? 'not-allowed' : 'pointer',\
    opacity: disabled || loading ? 0.5 : 1, border: 'none',\
    width: fullWidth ? '100%' : 'auto', whiteSpace: 'nowrap',\
  \}\
  const sizes = \{\
    sm: \{ padding: '6px 14px', fontSize: '13px' \},\
    md: \{ padding: '10px 20px', fontSize: '15px' \},\
    lg: \{ padding: '14px 28px', fontSize: '16px' \},\
  \}\
  const variants = \{\
    primary: \{ background: 'var(--black)', color: 'var(--white)' \},\
    secondary: \{ background: 'transparent', color: 'var(--black)', border: '1px solid var(--grey-200)' \},\
    ghost: \{ background: 'transparent', color: 'var(--grey-600)' \},\
    danger: \{ background: 'var(--red)', color: '#fff' \},\
  \}\
  return (\
    <>\
      <button type=\{type\} onClick=\{onClick\} disabled=\{disabled || loading\} style=\{\{ ...base, ...sizes[size], ...variants[variant], ...extraStyle \}\}>\
        \{loading ? (\
          <>\
            <span style=\{\{ width: '14px', height: '14px', border: '2px solid currentColor', borderTopColor: 'transparent', borderRadius: '50%', animation: 'btn-spin 0.6s linear infinite', display: 'inline-block', flexShrink: 0 \}\} />\
            aguarde...\
          </>\
        ) : children\}\
      </button>\
      <style>\{`@keyframes btn-spin \{ to \{ transform: rotate(360deg); \} \}`\}</style>\
    </>\
  )\
\}}