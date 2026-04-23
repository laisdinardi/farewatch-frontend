{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 'use client'\
\
export default function Toggle(\{ checked, onChange, label, hint, disabled = false \}) \{\
  return (\
    <div style=\{\{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', padding: '14px 0', borderBottom: '1px solid var(--grey-100)' \}\}>\
      <div>\
        <div style=\{\{ fontSize: '15px', color: 'var(--black)' \}\}>\{label\}</div>\
        \{hint && <div style=\{\{ fontSize: '12px', color: 'var(--grey-400)', marginTop: '2px' \}\}>\{hint\}</div>\}\
      </div>\
      <button type="button" onClick=\{() => !disabled && onChange(!checked)\} disabled=\{disabled\}\
        style=\{\{ width: '44px', height: '24px', borderRadius: '12px', background: checked ? 'var(--black)' : 'var(--grey-200)', border: 'none', cursor: disabled ? 'not-allowed' : 'pointer', position: 'relative', transition: 'background 0.2s ease', flexShrink: 0, opacity: disabled ? 0.5 : 1 \}\}>\
        <span style=\{\{ position: 'absolute', top: '3px', left: checked ? '23px' : '3px', width: '18px', height: '18px', borderRadius: '50%', background: '#fff', transition: 'left 0.2s ease', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' \}\} />\
      </button>\
    </div>\
  )\
\}}