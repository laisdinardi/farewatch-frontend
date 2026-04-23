{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const TOKEN_KEY = 'fw_token'\
const USER_KEY = 'fw_user'\
\
export function getToken() \{\
  if (typeof window === 'undefined') return null\
  return localStorage.getItem(TOKEN_KEY)\
\}\
\
export function getUser() \{\
  if (typeof window === 'undefined') return null\
  const u = localStorage.getItem(USER_KEY)\
  return u ? JSON.parse(u) : null\
\}\
\
export function setAuth(token, user) \{\
  localStorage.setItem(TOKEN_KEY, token)\
  localStorage.setItem(USER_KEY, JSON.stringify(user))\
\}\
\
export function clearAuth() \{\
  localStorage.removeItem(TOKEN_KEY)\
  localStorage.removeItem(USER_KEY)\
\}}