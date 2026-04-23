{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 'use client'\
import \{ useState \} from 'react'\
\
export default function Input(\{ label, hint, error, type = 'text', placeholder, value, onChange, required = false, disabled = false, style: extraStyle = \{\}, ...props \}) \{\
  const [focused, setFocused] = useState(false)\
  return (\
    <div style=\{\{ display: 'flex', flexDirection: 'column', gap: '6px', ...extraStyle \}\}>\
      \{label && (\
        <label style=\{\{ fontSize: '13px', fontWeight: 500, color: 'var(--grey-600)', letterSpacing: '0.04em', textTransform: 'uppercase' \}\}>\
          \{label\}\{required && <span style=\{\{ color: 'var(--accent-dark)', marginLeft: '3px' \}\}>*</span>\}\
        </label>\
      )\}\
      <input\
        type=\{type\} placeholder=\{placeholder\} value=\{value\} onChange=\{onChange\}\
        disabled=\{disabled\} onFocus=\{() => setFocused(true)\} onBlur=\{() => setFocused(false)\}\
        style=\{\{\
          padding: '10px 14px',\
          background: disabled ? 'var(--grey-100)' : 'var(--white)',\
          border: `1px solid $\{error ? 'var(--red)' : focused ? 'var(--black)' : 'var(--grey-200)'\}`,\
          borderRadius: 'var(--radius)', fontSize: '15px', color: 'var(--black)',\
          outline: 'none', transition: 'border-color 0.15s ease', width: '100%', fontFamily: 'var(--font-body)',\
        \}\}\
        \{...props\}\
      />\
      \{hint && !error && <span style=\{\{ fontSize: '12px', color: 'var(--grey-400)' \}\}>\{hint\}</span>\}\
      \{error && <span style=\{\{ fontSize: '12px', color: 'var(--red)' \}\}>\{error\}</span>\}\
    </div>\
  )\
\}}