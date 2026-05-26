'use client'

import React, { useEffect, useRef, memo } from 'react'

export function MarketOverview({}) {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!container.current) return

    const script = document.createElement('script')
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js'
    script.type = 'text/javascript'
    script.async = true
    script.innerHTML = JSON.stringify({
      width: '100%',
      height: '100%',
      symbolsGroups: [
        {
          name: 'Indices',
          originalName: 'Indices',
          symbols: [
            {
              name: 'INDEX:NIFTY',
              displayName: 'Nifty 50'
            },
            {
              name: 'INDEX:NIFTYBANK',
              displayName: 'Nifty Bank'
            },
            {
              name: 'INDEX:NIFTYMIDCAP',
              displayName: 'Nifty Midcap'
            },
            {
              name: 'BSE:SENSEX',
              displayName: 'Sensex'
            },
            {
              name: 'NSE:NIFTYIT',
              displayName: 'Nifty IT'
            },
            {
              name: 'NSE:NIFTYPHARMA',
              displayName: 'Nifty Pharma'
            }
          ]
        },
        {
          name: 'Sector Leaders',
          originalName: 'Sector Leaders',
          symbols: [
            {
              name: 'NSE:RELIANCE',
              displayName: 'Reliance Industries'
            },
            {
              name: 'NSE:HDFCBANK',
              displayName: 'HDFC Bank'
            },
            {
              name: 'NSE:ICICIBANK',
              displayName: 'ICICI Bank'
            },
            {
              name: 'NSE:TCS',
              displayName: 'TCS'
            },
            {
              name: 'NSE:INFY',
              displayName: 'Infosys'
            },
            {
              name: 'NSE:ITC',
              displayName: 'ITC'
            }
          ]
        },
        {
          name: 'Midcaps',
          originalName: 'Midcaps',
          symbols: [
            {
              name: 'NSE:LT',
              displayName: 'Larsen & Toubro'
            },
            {
              name: 'NSE:MARUTI',
              displayName: 'Maruti Suzuki'
            },
            {
              name: 'NSE:BAJFINANCE',
              displayName: 'Bajaj Finance'
            },
            {
              name: 'NSE:KOTAKBANK',
              displayName: 'Kotak Mahindra Bank'
            },
            {
              name: 'NSE:AXISBANK',
              displayName: 'Axis Bank'
            }
          ]
        },
        {
          name: 'Consumption',
          originalName: 'Consumption',
          symbols: [
            {
              name: 'NSE:TITAN',
              displayName: 'Titan'
            },
            {
              name: 'NSE:BHARTIARTL',
              displayName: 'Bharti Airtel'
            },
            {
              name: 'NSE:ASIANPAINT',
              displayName: 'Asian Paints'
            },
            {
              name: 'NSE:ULTRACEMCO',
              displayName: 'UltraTech Cement'
            },
            {
              name: 'NSE:HINDUNILVR',
              displayName: 'Hindustan Unilever'
            },
            {
              name: 'NSE:BRITANNIA',
              displayName: 'Britannia'
            }
          ]
        }
      ],
      showSymbolLogo: true,
      isTransparent: true,
      colorTheme: 'light',
      locale: 'en'
      // backgroundColor: "#ffffff"
    })

    container.current.appendChild(script)

    return () => {
      if (container.current) {
        container.current.removeChild(script)
      }
    }
  }, [])

  return (
    <div style={{ height: '300px' }}>
      <div
        className="tradingview-widget-container"
        ref={container}
        style={{ height: '100%', width: '100%' }}
      >
        <div
          className="tradingview-widget-container__widget"
          style={{ height: 'calc(100% - 32px)', width: '100%' }}
        ></div>
        <div className="tradingview-widget-copyright">
          <a
            href="https://www.tradingview.com/"
            rel="noopener nofollow"
            target="_blank"
          >
            <span className="">Track all markets on TradingView</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default memo(MarketOverview)