{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import './globals.css'\
import \{ Toaster \} from 'react-hot-toast'\
\
export const metadata = \{\
  title: 'FareWatch \'97 Flight Deal Alerts',\
  description: 'Monitore pre\'e7os de passagens e receba alertas de promo\'e7\'f5es',\
\}\
\
export default function RootLayout(\{ children \}) \{\
  return (\
    <html lang="pt-BR">\
      <body>\
        \{children\}\
        <Toaster\
          position="bottom-right"\
          toastOptions=\{\{\
            style: \{\
              background: '#0a0a0a',\
              color: '#f7f5f0',\
              fontFamily: 'Outfit, sans-serif',\
              fontSize: '14px',\
              borderRadius: '4px',\
            \},\
          \}\}\
        />\
      </body>\
    </html>\
  )\
\}}